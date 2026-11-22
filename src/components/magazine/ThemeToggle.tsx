import { useId } from 'react';
import { useTheme } from '../../context/ThemeContext';

/** Sliding sun ⇄ moon switch. The crescent is a mask that glides over the disc. */
export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const dark = theme === 'dark';
  const id = useId().replace(/:/g, '');

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="toggle"
      onClick={toggle}
    >
      <span className="toggle__knob">
        <svg className="toggle__svg" viewBox="0 0 24 24" aria-hidden="true">
          <defs>
            <mask id={`bite-${id}`}>
              <rect width="24" height="24" fill="#fff" />
              <circle className="toggle__bite" cx="12" cy="12" r="7.5" fill="#000" />
            </mask>
          </defs>
          <g className="toggle__rays" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {Array.from({ length: 8 }).map((_, i) => (
              <line key={i} x1="12" y1="1.4" x2="12" y2="3.6" transform={`rotate(${i * 45} 12 12)`} />
            ))}
          </g>
          <circle className="toggle__core" cx="12" cy="12" r="6" fill="currentColor" mask={`url(#bite-${id})`} />
        </svg>
      </span>
    </button>
  );
}
