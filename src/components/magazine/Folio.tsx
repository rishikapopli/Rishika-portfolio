import type { HTMLAttributes } from 'react';

/** The running head every chapter opens with: its label, a hairline, its page. */
export default function Folio({ label, page, className = '', ...rest }: { label: string; page: string } & HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={`ds-folio mono ${className}`.trim()} {...rest}>
      <span>{label}</span>
      <i aria-hidden="true" />
      <span>{page}</span>
    </p>
  );
}
