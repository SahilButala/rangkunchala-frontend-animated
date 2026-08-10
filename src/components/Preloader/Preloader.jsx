import { useEffect, useState } from 'react';

const WORDMARK = 'Rangkunchala';
const HOLD_MS = 1500; // how long the wordmark sits fully visible before the curtain parts
const EXIT_MS = 900; // must match the panel transition duration in index.css

/**
 * One-time entrance sequence: two panels hold center while the wordmark
 * types in letter by letter, then part like a curtain to reveal the site.
 * Renders nothing on repeat visits within the tab (see App.jsx) and skips
 * entirely for prefers-reduced-motion.
 */
export default function Preloader() {
  const [exiting, setExiting] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setRemoved(true);
      return undefined;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const exitTimer = setTimeout(() => setExiting(true), HOLD_MS);
    const removeTimer = setTimeout(() => {
      setRemoved(true);
      document.body.style.overflow = prevOverflow;
    }, HOLD_MS + EXIT_MS);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(removeTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (removed) return null;

  return (
    <div aria-hidden="true" className={`preloader fixed inset-0 z-[100] ${exiting ? 'preloader-exit' : ''}`}>
      <div className="preloader-panel preloader-panel-left" />
      <div className="preloader-panel preloader-panel-right" />
      <div className="preloader-content absolute inset-0 flex flex-col items-center justify-center">
        <p className="font-display italic text-3xl md:text-4xl text-wall tracking-wide">
          {WORDMARK.split('').map((char, i) => (
            <span
              key={i}
              className="preloader-letter"
              style={{ animationDelay: `${180 + i * 45}ms` }}
            >
              {char}
            </span>
          ))}
        </p>
        <div className="mt-6 w-40 h-px bg-wall/15 overflow-hidden">
          <div className="preloader-bar h-full bg-brass" />
        </div>
      </div>
    </div>
  );
}
