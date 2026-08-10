import Reveal from '../common/Reveal.jsx';

const REASONS = [
  { title: 'Authenticated Works', desc: 'Every piece is verified and comes with provenance.' },
  { title: 'Personal Curation', desc: 'One-on-one guidance from selection to acquisition.' },
  { title: 'Trusted Reputation', desc: 'Years of relationships with artists and collectors.' },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-28 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="uppercase tracking-widest2 text-brass text-xs mb-4 text-center">
            03 — Why Choose Us
          </p>
          <h2 className="font-display text-4xl mb-16 text-center">The Rangkunchala Difference</h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-12">
          {REASONS.map((reason, i) => (
            <Reveal key={reason.title} delay={i * 130}>
              <div className="group text-center border-t border-stone pt-6 transition-colors duration-300 hover:border-brass">
                <span className="font-display italic text-brass text-sm inline-block transition-transform duration-300 group-hover:-translate-y-1">
                  0{i + 1}
                </span>
                <h3 className="font-display text-xl mt-3 mb-3">{reason.title}</h3>
                <p className="text-ink/60 text-sm leading-relaxed">{reason.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
