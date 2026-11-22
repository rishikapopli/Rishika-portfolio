import { useLocation } from 'react-router-dom';

/** Fixed paper-grain overlay (styles in styles/mag/base.css). Oddments brings its own film grain. */
export default function Grain() {
  const { pathname } = useLocation();
  if (pathname.startsWith('/oddments')) return null;
  return <div className="mag-grain" aria-hidden="true" />;
}
