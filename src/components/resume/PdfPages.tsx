import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import type { PDFDocumentProxy, RenderTask } from 'pdfjs-dist';
import { RESUME } from '../../data/resume';

const two = (n: number) => String(n).padStart(2, '0');

/** True once the element is near the screen, so the PDF is only fetched when it is about to be seen. */
function useNear(el: React.RefObject<HTMLElement | null>) {
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!el.current || typeof IntersectionObserver === 'undefined') { setNear(true); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setNear(true); io.disconnect(); }
    }, { rootMargin: '900px 0px' });
    io.observe(el.current);
    return () => io.disconnect();
  }, [el]);
  return near;
}

/** The real pages of the PDF, drawn one at a time at their own proportions. */
export default function PdfPages({ url, onPages }: { url: string; onPages: (n: number) => void }) {
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLAnchorElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const near = useNear(root);
  const [doc, setDoc] = useState<PDFDocumentProxy | null>(null);
  const [page, setPage] = useState(1);
  /** the page currently on the canvas (0 until the first one is drawn) */
  const [drawn, setDrawn] = useState(0);
  const [ratio, setRatio] = useState(1 / Math.SQRT2);
  const [width, setWidth] = useState(0);
  const [words, setWords] = useState('');
  const [failed, setFailed] = useState(false);

  // open the file
  useEffect(() => {
    if (!near) return;
    let gone = false;
    let task: { destroy: () => Promise<void> } | null = null;
    (async () => {
      const { openPdf } = await import('./pdfjs');
      if (gone) return;
      const loading = openPdf(url);
      task = loading;
      const opened = await loading.promise;
      if (gone) return;
      setDoc(opened);
      onPages(opened.numPages);
    })().catch(() => { if (!gone) setFailed(true); });
    return () => {
      gone = true;
      setDoc(null);
      task?.destroy().catch(() => {});
    };
  }, [near, url, onPages]);

  // follow the width the page is shown at
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    let timer = 0;
    const measure = () => setWidth(Math.round(el.clientWidth));
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => { window.clearTimeout(timer); timer = window.setTimeout(measure, 150); });
    ro.observe(el);
    return () => { window.clearTimeout(timer); ro.disconnect(); };
  }, [failed]);

  // draw the current page off screen, then lay it down in one step
  useEffect(() => {
    if (!doc || !width) return;
    let gone = false;
    let task: RenderTask | null = null;
    (async () => {
      const sheet = await doc.getPage(page);
      if (gone) return;
      const natural = sheet.getViewport({ scale: 1 });
      const density = Math.min(window.devicePixelRatio || 1, 2.5);
      const viewport = sheet.getViewport({ scale: (width * density) / natural.width });
      const off = document.createElement('canvas');
      off.width = Math.round(viewport.width);
      off.height = Math.round(viewport.height);
      task = sheet.render({ canvas: off, viewport });
      await task.promise;
      const on = canvas.current;
      if (gone || !on) return;
      on.width = off.width;
      on.height = off.height;
      on.getContext('2d')?.drawImage(off, 0, 0);
      setRatio(natural.width / natural.height);
      setDrawn(page);
      // the same words, for screen readers: a canvas is only a picture to them
      const content = await sheet.getTextContent();
      if (!gone) setWords(content.items.map((i) => ('str' in i ? i.str + (i.hasEOL ? '\n' : '') : '')).join('').trim());
    })().catch((error: unknown) => {
      if (!gone && (error as { name?: string })?.name !== 'RenderingCancelledException') setFailed(true);
    });
    return () => { gone = true; task?.cancel(); };
  }, [doc, page, width]);

  const total = doc?.numPages ?? 0;
  const turn = (to: number) => { if (to >= 1 && to <= total) setPage(to); };
  const keys = (e: KeyboardEvent) => {
    if (total < 2 || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
    e.preventDefault();
    turn(page + (e.key === 'ArrowRight' ? 1 : -1));
  };

  if (failed) {
    return (
      <div className="rs-view" ref={root}>
        <div className="rs-notice" role="status">
          <p className="rs-notice__big">The preview couldn’t be drawn.</p>
          <p className="rs-notice__small">The file is filed. Use Open resume to read it.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rs-view" ref={root} onKeyDown={keys}>
      <a
        ref={frame} className={`rs-page${drawn ? ' is-drawn' : ''}`} style={{ aspectRatio: String(ratio) }}
        href={url} target="_blank" rel="noopener"
        aria-label={`${RESUME.owner}’s resume${total ? `, page ${page} of ${total}` : ''}. Opens the PDF in a new tab.`}
      >
        {/* dimmed while the next page is being drawn, so a turn reads as a short fade */}
        <canvas ref={canvas} data-page={drawn || undefined} className={drawn === page ? 'is-current' : ''} aria-hidden="true" />
        {!drawn && <span className="rs-page__wait mono" role="status">Setting the page…</span>}
      </a>

      {total > 0 && (
        <div className="rs-folio" role="group" aria-label="Pages">
          <p className="rs-folio__count" aria-live="polite">
            <span className="mono">Page</span>
            <b>{two(page)}</b>
            <span className="rs-folio__of mono">of {two(total)}</span>
          </p>
          {total > 1 && (
            <div className="rs-folio__turn">
              {/* aria-disabled, not disabled: focus stays put at the first and last page */}
              <button type="button" aria-label="Previous page" aria-disabled={page === 1} onClick={() => turn(page - 1)}>←</button>
              <button type="button" aria-label="Next page" aria-disabled={page === total} onClick={() => turn(page + 1)}>→</button>
            </div>
          )}
        </div>
      )}

      {words && <div className="sr-only">{`Text of page ${drawn}: ${words}`}</div>}
    </div>
  );
}
