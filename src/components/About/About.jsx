import { GALLERY_INTERIOR } from '../../utils/artworks.js';
import Reveal from '../common/Reveal.jsx';

export default function About() {
  return (
    <section id="about" className="py-28 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[0.8fr_1.2fr] gap-16 items-center">
        <Reveal direction="left">
          <figure className="max-w-sm group">
            <div className="aspect-[4/5] overflow-hidden shadow-[0_25px_60px_-20px_rgba(18,18,16,0.5)] transition-shadow duration-500 group-hover:shadow-[0_35px_70px_-15px_rgba(18,18,16,0.6)]">
              <img
                src={GALLERY_INTERIOR.image}
                alt="Gallery interior"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />
            </div>
          </figure>
        </Reveal>

        <Reveal direction="right" delay={150}>
          <div>
            <p className="uppercase tracking-widest2 text-brass text-xs mb-4">01 — About</p>
            <h2 className="font-display text-4xl mb-6 leading-tight">Our Story</h2>
            <p className="text-ink/70 leading-relaxed mb-4 max-w-xl">
              Replace with the gallery's real about copy — history, mission,
              and what makes Rangkunchala distinct from other galleries.
            </p>
            <p className="text-ink/70 leading-relaxed max-w-xl">
              A second paragraph on the founders, the space, or the kind of
              artists the gallery represents works well here.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
