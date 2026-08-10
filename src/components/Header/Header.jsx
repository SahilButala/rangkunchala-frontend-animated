import { useEffect, useState } from 'react';
import { NAV_SECTIONS } from '../../utils/navigation.js';
import { useScrollSpy } from '../../hooks/useScrollSpy.js';

export default function Header() {
  const activeId = useScrollSpy(NAV_SECTIONS.map((s) => s.id));
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 bg-ink/95 backdrop-blur text-wall border-b transition-all duration-300 ${
        scrolled ? 'border-brass/30 shadow-[0_8px_30px_-15px_rgba(0,0,0,0.6)]' : 'border-brass/20'
      }`}
    >
      <div
        className={`max-w-6xl mx-auto flex items-center justify-between px-6 transition-all duration-300 ${
          scrolled ? 'py-3.5' : 'py-5'
        }`}
      >
        <a
          href="#top"
          className="font-display italic text-2xl tracking-wide transition-transform duration-300 hover:scale-105 inline-block"
        >
          Rangkunchala
        </a>
        <nav className="hidden md:flex gap-9 text-xs uppercase tracking-widest2">
          {NAV_SECTIONS.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={`group relative pb-1 transition-colors duration-300 hover:text-brass ${
                activeId === section.id ? 'text-brass' : 'text-wall/60'
              }`}
            >
              {section.label}
              <span
                className={`absolute left-0 right-0 -bottom-[1px] h-px bg-brass origin-left transition-transform duration-300 ease-out group-hover:scale-x-100 ${
                  activeId === section.id ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
