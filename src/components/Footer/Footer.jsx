import Reveal from '../common/Reveal.jsx';

export default function Footer() {
  return (
    <footer className="bg-ink text-wall/50 text-xs uppercase tracking-widest2 py-10 px-6 text-center border-t border-brass/20">
      <Reveal>
        <p>&copy; {new Date().getFullYear()} Rangkunchala Art Gallery — All Rights Reserved</p>
      </Reveal>
    </footer>
  );
}
