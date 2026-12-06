import { useState } from 'react';
import { CHAPTERS, COMMUNITIES, EXCHANGE, HACKATHONS, OPENING, type ChapterId } from '../../data/beyond';

type Open = (id: ChapterId, from: HTMLElement) => void;
const hack = (id: string) => HACKATHONS.find((h) => h.id === id)!;

/** a small, quiet sprig of leaves: the botanical note for the Tokyo chapter */
const Sprig = () => (
  <svg className="bd-sprig" viewBox="0 0 120 90" aria-hidden="true">
    <path d="M8 84 C 30 62 52 40 96 8" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    {[[24, 66, -40], [38, 52, 30], [50, 44, -50], [64, 30, 25], [78, 20, -45], [92, 10, 20]].map(([x, y, r], i) => (
      <ellipse key={i} cx={x} cy={y} rx="9" ry="3.6" transform={`rotate(${r} ${x} ${y})`} fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="0.9" />
    ))}
  </svg>
);

/**
 * The title is the hero. Under it, three chapters stand as three distinct worlds in asymmetric
 * columns of different widths and heights: raspberry and pink, lavender and periwinkle, sage and mint.
 * Nothing overlaps; every world opens a full-screen chapter.
 */
export default function Canvas({ open }: { open: Open }) {
  const [on, setOn] = useState<ChapterId | null>(null);
  const [a, b, c] = CHAPTERS;
  const sandbox = hack('sandbox'), agentic = hack('agentic'), cyber = hack('cyber');
  const world = (id: ChapterId, cls: string) => ({
    type: 'button' as const, className: `bd-world ${cls}`, 'data-ch': id, 'data-card': id, 'data-in': true,
    onClick: (e: React.MouseEvent<HTMLElement>) => open(id, e.currentTarget),
    onPointerEnter: () => setOn(id), onPointerLeave: () => setOn(null), onFocus: () => setOn(id), onBlur: () => setOn(null),
  });

  return (
    <div className="bd-opening">
      <header className="bd-hero-t">
        <h2 className="bd-title" aria-label={OPENING.title}>
          <span className="bd-ln"><span data-ln>Beyond</span></span>
          <span className="bd-ln bd-ln--2"><span data-ln>the Code</span></span>
        </h2>
        <div className="bd-intro">
          <span className="mono bd-intro__k">{OPENING.chapter}</span>
          <p>{OPENING.line}</p>
          <span className="mono bd-intro__hint">Open any chapter below<i aria-hidden="true" /></span>
        </div>
      </header>

      <div className="bd-worlds" data-on={on ?? undefined}>
        {/* ── 01 · raspberry, rose and warm pink ── */}
        <button {...world('hackathons', 'bd-world--a')} aria-label={`${a.title}. Open the chapter`}>
          <span className="bd-w__head"><span className="mono">01</span><strong>Hackathons <em>&amp;</em> Milestones</strong></span>
          <span className="bd-pics">
            <span className="bd-pic bd-pic--sandbox" data-reveal><img src={sandbox.photo!.src} alt="" loading="eager" decoding="async" /></span>
            <span className="bd-pic bd-pic--agentic" data-reveal><img src={agentic.certificate.src} alt="" loading="eager" decoding="async" /></span>
            <span className="bd-pic bd-pic--cyber" data-reveal><img src={cyber.certificate.src} alt="" loading="eager" decoding="async" /></span>
          </span>
          <span className="bd-wins">
            <span><b>Runner-Up</b><i>Agentic AI Hackathon</i><em>₹5,000 · + 2 months of ChatGPT Plus</em></span>
            <span><b>Innovation Award</b><i>Cyber AI Hackathon</i><em>₹3,000</em></span>
            <span><b>Runner Up</b><i>Sandbox 4.0</i><em>₹15,000 · Social Media Star ₹2,000</em></span>
          </span>
        </button>

        {/* ── 02 · lavender, periwinkle and soft blue ── */}
        <button {...world('communities', 'bd-world--b')} aria-label={`${b.title}. Open the chapter`}>
          <span className="bd-w__head"><span className="mono">02</span><strong>Communities <em>&amp;</em> Collaborations</strong></span>
          <span className="bd-crew">
            {COMMUNITIES.map((m) => (
              <span key={m.id} className={`bd-crew__p bd-crew__p--${m.id}`}>
                <b>{m.name}</b>
                <i>{m.role}</i>
                {m.short && <em>{m.short}</em>}
              </span>
            ))}
          </span>
        </button>

        {/* ── 03 · sage, mint and a little botany ── */}
        <button {...world('japan', 'bd-world--c')} aria-label={`${c.title}: ${EXCHANGE.programme}. Open the chapter`}>
          <Sprig />
          <span className="bd-w__head"><span className="mono">03</span><strong>Places <em>&amp;</em> Perspectives</strong></span>
          <span className="bd-trip">
            <span className="bd-pic bd-pic--group" data-reveal><img src={EXCHANGE.photos[0].src} alt="" loading="eager" decoding="async" /></span>
            <span className="bd-pic bd-pic--lunch" data-reveal><img src={EXCHANGE.photos[1].src} alt="" loading="eager" decoding="async" /></span>
            <span className="bd-pic bd-pic--hall" data-reveal><img src={EXCHANGE.photos[2].src} alt="" loading="eager" decoding="async" /></span>
          </span>
          <span className="bd-note">
            <span className="bd-note__ja" lang="ja" aria-hidden="true">東京</span>
            <span className="mono">{EXCHANGE.place} · {EXCHANGE.dates}</span>
            <span className="bd-note__p">{EXCHANGE.programme}, Toyo University</span>
          </span>
        </button>
      </div>
    </div>
  );
}
