import Reveal from '../common/Reveal.jsx';

const SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com/rangkunchala.artgallery/' },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61573878404267' },
];

// Static site: this form has no backend. If a working submit is needed later,
// wire it to a form service (e.g. Formspree) via its action URL — no api/
// folder or server code required for that.
export default function Contact() {
  return (
    <section id="contact" className="py-28 px-6 overflow-hidden">
      <div className="max-w-2xl mx-auto text-center">
        <Reveal>
          <p className="uppercase tracking-widest2 text-brass text-xs mb-4">05 — Contact</p>
          <h2 className="font-display text-4xl mb-6">Get In Touch</h2>
          <p className="text-ink/60 mb-12 max-w-md mx-auto">
            Replace with real contact copy, address, phone, and email.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <form className="grid gap-5 text-left">
            <input
              type="text"
              placeholder="Name"
              className="bg-transparent border-0 border-b border-stone px-1 py-3 transition-colors duration-300 focus:outline-none focus:border-brass placeholder:text-ink/40"
            />
            <input
              type="email"
              placeholder="Email"
              className="bg-transparent border-0 border-b border-stone px-1 py-3 transition-colors duration-300 focus:outline-none focus:border-brass placeholder:text-ink/40"
            />
            <textarea
              placeholder="Message"
              rows={4}
              className="bg-transparent border-0 border-b border-stone px-1 py-3 transition-colors duration-300 focus:outline-none focus:border-brass placeholder:text-ink/40"
            />
            <button
              type="submit"
              className="justify-self-start mt-4 px-8 py-3 bg-ink text-wall text-sm uppercase tracking-widest2 transition-all duration-300 hover:bg-oxblood hover:-translate-y-0.5 active:translate-y-0 active:scale-95"
            >
              Send Message
            </button>
          </form>
        </Reveal>

        <Reveal delay={220}>
          <div className="flex justify-center gap-8 mt-14 text-xs uppercase tracking-widest2">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="text-ink/60 transition-all duration-300 hover:text-oxblood hover:tracking-[0.3em]"
              >
                {s.label}
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
