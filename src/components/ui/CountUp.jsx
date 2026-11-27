import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

const format = (number) => Math.round(number).toLocaleString('en-US');

/** Counts from zero to `value` the first time it scrolls into view. */
export default function CountUp({ value, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) return undefined;
    const controls = animate(0, value, { duration: 1.8, ease: 'easeOut', onUpdate: setCurrent });
    return () => controls.stop();
  }, [inView, reduceMotion, value]);

  return (
    <span ref={ref}>
      {/* Screen readers get the final figure, not the animation. */}
      <span aria-hidden="true">
        {format(reduceMotion ? value : current)}
        {suffix}
      </span>
      <span className="sr-only">
        {format(value)}
        {suffix}
      </span>
    </span>
  );
}
