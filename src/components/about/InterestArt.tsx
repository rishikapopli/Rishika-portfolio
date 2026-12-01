/*
 * Six little drawings, one for each interest. Flat paper colours and a plum line; the part
 * wrapped in .a-move is what stirs when the object is pointed at.
 */
import type { ReactNode } from 'react';

const ART: Record<string, ReactNode> = {
  tech: (
    <>
      <path d="M50 50 22 26M50 50l30-22M50 50 24 76M50 50l28 24M22 26l32-9 26 11M24 76l30 8 24-10" />
      <circle cx="22" cy="26" r="5" className="f-lav" /><circle cx="80" cy="28" r="6" className="f-blush" />
      <circle cx="24" cy="76" r="6" className="f-butter" /><circle cx="78" cy="74" r="5" className="f-lav" />
      <circle cx="54" cy="17" r="3" className="f-paper" /><circle cx="54" cy="84" r="3" className="f-paper" />
      <rect x="35" y="35" width="30" height="30" rx="5" className="f-paper" />
      <path className="a-move f-butter" d="M50 40c1.6 6.4 3.6 8.4 10 10-6.4 1.6-8.4 3.6-10 10-1.6-6.4-3.6-8.4-10-10 6.4-1.6 8.4-3.6 10-10Z" />
    </>
  ),
  world: (
    <>
      <circle cx="50" cy="48" r="29" className="f-lav" />
      <ellipse cx="50" cy="48" rx="13" ry="29" />
      <path d="M50 19v58M22 40h56M22 57h56" />
      <path d="M30 82h40M50 77v5" />
      <g className="a-move">
        <ellipse cx="50" cy="48" rx="42" ry="14" transform="rotate(-20 50 48)" strokeDasharray="3 4" />
        <circle cx="89" cy="34" r="4.5" className="f-butter" />
      </g>
    </>
  ),
  ideas: (
    <>
      <path d="M12 20h50a6 6 0 0 1 6 6v24a6 6 0 0 1-6 6H34L22 68V56H12a6 6 0 0 1-6-6V26a6 6 0 0 1 6-6Z" className="f-butter" />
      <path d="M22 33c-4 2-5 6-5 10h7v-8M35 33c-4 2-5 6-5 10h7v-8" />
      <g className="a-move">
        <path d="M46 40h40a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6h-6v11L68 72H46a6 6 0 0 1-6-6V46a6 6 0 0 1 6-6Z" className="f-blush" />
        <path d="M60 51c1-6 13-6 13 0 0 5-7 4-7 10M66 66v1" />
      </g>
    </>
  ),
  ventures: (
    <>
      <path d="M10 82c18 2 30-6 25-15-4-7-13 0-5 6 12 8 26-2 32-14" strokeDasharray="3 4" />
      <g className="a-move">
        <path d="M90 16 42 38l18 8Z" className="f-paper" />
        <path d="M90 16 60 46l4 22Z" className="f-lav" />
        <path d="m60 46 4 22 8-14Z" className="f-blush" />
      </g>
      <path d="M17 30l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" className="f-butter" />
    </>
  ),
  design: (
    <>
      <path d="M14 70C20 24 66 90 84 28" />
      <path d="M14 70 10 46M84 28l4 24" strokeDasharray="2 3" />
      <rect x="10" y="66" width="9" height="9" className="f-lav" /><rect x="79" y="23" width="9" height="9" className="f-lav" />
      <circle cx="10" cy="46" r="3.5" className="f-paper" /><circle cx="88" cy="52" r="3.5" className="f-paper" />
      <path className="a-move f-butter" d="m44 38 28 16-13 3 8 15-8 4-8-15-9 9Z" />
    </>
  ),
  culture: (
    <>
      <path d="M50 38C40 29 26 29 12 33v43c14-4 28-4 38 5 10-9 24-9 38-5V33c-14-4-28-4-38 5Z" className="f-paper" />
      <path d="M50 38v43M20 43c8-2 15-1 22 2M20 53c8-2 15-1 22 2M20 63c8-2 15-1 22 2" />
      <path className="a-move f-blush" d="M58 33c9-4 18-5 24-2v32l-12-5-12 9Z" />
      <circle cx="50" cy="17" r="8" className="f-butter" />
      <path d="M50 3v3M36 9l3 3M64 9l-3 3M33 20h4M63 20h4" />
    </>
  ),
};

export default function InterestArt({ id }: { id: string }) {
  return (
    <svg className="ap-art" viewBox="0 0 100 100" aria-hidden="true">
      {ART[id] ?? ART.tech}
    </svg>
  );
}
