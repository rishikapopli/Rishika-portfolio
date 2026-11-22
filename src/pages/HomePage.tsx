import { useRef } from 'react';
import PaperBackground from '../components/magazine/PaperBackground';
import MagazineCover from '../components/magazine/MagazineCover';
import EditorialStatement from '../components/magazine/EditorialStatement';
import { useCoverIntro } from '../hooks/useCoverIntro';
import { useLetterHover } from '../hooks/useLetterHover';

export default function HomePage() {
  const root = useRef<HTMLDivElement>(null);
  useCoverIntro(root);
  useLetterHover(root);

  return (
    <div className="mag" ref={root} data-motion="pending">
      <PaperBackground />
      <MagazineCover />
      <EditorialStatement />
    </div>
  );
}
