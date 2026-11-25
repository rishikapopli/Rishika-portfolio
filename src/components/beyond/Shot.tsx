import type { Photo } from '../../data/beyond';

/** A photograph, or a clearly labelled placeholder until `src` is set in src/data/beyond.ts. */
export default function Shot({ photo, className = '' }: { photo: Photo; className?: string }) {
  if (photo.src) {
    return (
      <div className={`bd-shot ${className}`}>
        <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
      </div>
    );
  }
  return (
    <div className={`bd-shot bd-shot--ph ${className}`} role="img" aria-label={`Placeholder: ${photo.label}`}>
      <span className="mono">[Photo] {photo.label}</span>
    </div>
  );
}
