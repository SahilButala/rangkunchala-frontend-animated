import { ARTWORKS } from '../../utils/artworks.js';
import FramedCanvas from './FramedCanvas.jsx';
import Reveal from '../common/Reveal.jsx';

export default function Gallery() {
  return (
    <section id="gallery" className="py-28 px-6 bg-ink text-wall grain overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="uppercase tracking-widest2 text-brass text-xs mb-4 text-center">
            04 — Gallery
          </p>
          <h2 className="font-display text-4xl mb-16 text-center">Current Catalog</h2>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-12">
          {ARTWORKS.map((artwork, i) => (
            <Reveal key={artwork.id} delay={(i % 3) * 100}>
              <FramedCanvas artwork={artwork} theme="dark" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
