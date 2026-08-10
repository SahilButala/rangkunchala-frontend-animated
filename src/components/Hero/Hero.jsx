import { ARTWORKS } from '../../utils/artworks.js';
import FramedCanvas from '../Gallery/FramedCanvas.jsx';
import Reveal from '../common/Reveal.jsx';

export default function Hero() {
  const featured = ARTWORKS[0];

  return (
    <section id="top" className="relative pt-32 pb-24 px-6 bg-ink text-wall grain overflow-hidden">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
        <div>
          <Reveal delay={0}>
            <p className="uppercase tracking-widest2 text-brass text-xs mb-6">
              Est. — Contemporary Art Gallery
            </p>
          </Reveal>

          <Reveal delay={140}>
            <h1 className="font-display text-5xl md:text-6xl leading-[1.05] mb-8">
              Every wall
              <br />
              <span className="italic text-brass">tells a story</span>
              <br />
              worth owning.
            </h1>
          </Reveal>

          <Reveal delay={280}>
            <p className="max-w-md text-wall/60 leading-relaxed mb-10">
              Replace with real intro copy — one or two sentences on what
              Rangkunchala curates and who the collection is for.
            </p>
          </Reveal>

          <Reveal delay={420}>
            <div className="flex items-center gap-8">
              <a
                href="#gallery"
                className="px-8 py-3 bg-brass text-ink text-sm uppercase tracking-widest2 transition-all duration-300 hover:bg-wall hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-10px_rgba(166,134,63,0.55)]"
              >
                View Catalog
              </a>
              <a
                href="#contact"
                className="text-sm uppercase tracking-widest2 text-wall/60 transition-all duration-300 hover:text-brass hover:tracking-[0.3em]"
              >
                Enquire →
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={220} direction="right">
          <div className="animate-float">
            <FramedCanvas artwork={featured} className="max-w-xs mx-auto md:mx-0" theme="dark" />
          </div>
        </Reveal>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-brass/50 hover:text-brass transition-colors text-lg"
      >
        ↓
      </a>
    </section>
  );
}
