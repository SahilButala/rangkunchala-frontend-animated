import { useInView } from '../../hooks/useInView.js';

const OFFSET = {
  up: 'translate-y-8',
  down: '-translate-y-8',
  left: 'translate-x-8',
  right: '-translate-x-8',
  none: '',
};

/**
 * Fades + slides its children in the first time they cross into the
 * viewport. Wrap any block-level chunk of a section with this instead of
 * rendering it inert — pass `delay` (ms) to stagger a group of siblings
 * and `direction` to choose which way it slides in from.
 */
export default function Reveal({
  children,
  as: Tag = 'div',
  delay = 0,
  direction = 'up',
  className = '',
}) {
  const [ref, inView] = useInView();

  return (
    <Tag
      ref={ref}
      className={`transition-all duration-[850ms] ease-out ${
        inView ? 'opacity-100 translate-x-0 translate-y-0' : `opacity-0 ${OFFSET[direction]}`
      } ${className}`}
      style={{ transitionDelay: inView ? `${delay}ms` : '0ms' }}
    >
      {children}
    </Tag>
  );
}
