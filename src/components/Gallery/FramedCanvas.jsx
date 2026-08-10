import { useRef, useState } from 'react';

// How far the frame tilts toward the cursor, in degrees. Small on purpose —
// this should read as glass catching the light, not a game card flipping.
const MAX_TILT = 7;

export default function FramedCanvas({ artwork, className = '', showLabel = true, theme = 'light' }) {
  const captionColor = theme === 'dark' ? 'text-wall/60' : 'text-ink/70';
  const frameRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  const handleMouseMove = (e) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 .. 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -MAX_TILT, y: px * MAX_TILT });
  };

  const handleLeave = () => {
    setHovering(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <figure className={className} style={{ perspective: '1000px' }}>
      <div
        ref={frameRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={handleLeave}
        className="group relative aspect-[4/5] overflow-hidden shadow-[0_25px_60px_-20px_rgba(18,18,16,0.5)]"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: hovering ? 'transform 150ms ease-out' : 'transform 500ms ease-out',
          boxShadow: hovering
            ? '0 35px 70px -18px rgba(18,18,16,0.65)'
            : '0 25px 60px -20px rgba(18,18,16,0.5)',
          willChange: 'transform',
        }}
      >
        <img
          src={artwork.image}
          alt={artwork.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]"
        />
        {/* A faint diagonal glass glint that tracks the tilt — sells the "under glass" feel */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `linear-gradient(${115 + tilt.y * 3}deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 45%)`,
          }}
        />
      </div>
      {showLabel && (
        <figcaption className={`mt-3 flex items-baseline gap-3 ${captionColor}`}>
          <span className="font-display italic text-brass text-sm shrink-0">No. {artwork.id}</span>
          <span className="text-xs uppercase tracking-widest2 leading-relaxed">
            {artwork.title} — {artwork.medium}, {artwork.year}
          </span>
        </figcaption>
      )}
    </figure>
  );
}
