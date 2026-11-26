import type { Photo, Tone } from '../../data/beyond';

export type Form = 'sun' | 'half' | 'arch' | 'fold' | 'scene';

/**
 * A photograph, or a printed stand-in until `src` is set in src/data/beyond.ts.
 * The stand-in is a flat geometric composition, clearly labelled as missing.
 */
export default function Shot({ photo, className = '', tone = 'sage', form = 'sun', quiet = false }: {
  photo: Photo; className?: string; tone?: Tone; form?: Form; quiet?: boolean;
}) {
  if (photo.src) {
    return (
      <span className={`bd-shot ${className}`}>
        <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
      </span>
    );
  }
  return (
    <span className={`bd-shot bd-shot--ph bd-t-${tone} ${className}`} role="img" aria-label={`Photo not added yet: ${photo.label}`}>
      <i className={`bd-form bd-form--${form}`} aria-hidden="true" />
      {form === 'scene' && <i className="bd-form bd-form--sky" aria-hidden="true" />}
      {!quiet && <span className="bd-shot__lab mono" aria-hidden="true">Add photo: {photo.label}</span>}
    </span>
  );
}
