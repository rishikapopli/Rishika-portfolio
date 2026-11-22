import type { ReactNode } from 'react';
import MagazineHeader from './MagazineHeader';
import PaperBackground from './PaperBackground';

/** Minimal chrome for routes that are not designed yet. */
export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="mag mag--shell">
      <PaperBackground />
      <div className="shell">
        <MagazineHeader />
        <main className="shell__main">{children}</main>
      </div>
    </div>
  );
}
