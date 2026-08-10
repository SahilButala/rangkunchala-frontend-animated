import Reveal from '../common/Reveal.jsx';

const SERVICES = [
  {
    title: 'Curated Exhibitions',
    desc: 'Rotating exhibitions of original contemporary work, refreshed seasonally.',
  },
  {
    title: 'Art Acquisition',
    desc: 'Guidance on acquiring pieces for private or corporate collections.',
  },
  {
    title: 'Custom Commissions',
    desc: 'Original commissioned pieces tailored to a space or brief.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-28 px-6 bg-ink text-wall overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex items-end justify-between mb-14 flex-wrap gap-4">
            <div>
              <p className="uppercase tracking-widest2 text-brass text-xs mb-4">02 — Services</p>
              <h2 className="font-display text-4xl">What We Offer</h2>
            </div>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-px bg-wall/10">
          {SERVICES.map((service, i) => (
            <Reveal key={service.title} delay={i * 110}>
              <div className="bg-ink p-8 h-full transition-all duration-300 hover:bg-wall/5 hover:-translate-y-1">
                <h3 className="font-display italic text-xl mb-3 text-brass">{service.title}</h3>
                <p className="text-wall/60 text-sm leading-relaxed">{service.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
