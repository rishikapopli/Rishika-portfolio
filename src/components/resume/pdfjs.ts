/*
 * Mozilla's PDF.js, loaded only when there is a résumé to draw (see PdfPages).
 * The "legacy" build is the one that also runs in older browsers.
 */
import { GlobalWorkerOptions, getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
// bundled to an ordinary .js file, so every web host serves it with a script type
import workerUrl from 'pdfjs-dist/legacy/build/pdf.worker.mjs?worker&url';

GlobalWorkerOptions.workerSrc = workerUrl;

export const openPdf = (url: string) => getDocument({ url });
