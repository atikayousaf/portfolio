import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

const spring = { stiffness: 220, damping: 14 };

/** Pulls its child gently towards the mouse. */
export default function Magnetic({ strength = 0.25, children }) {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, spring);
  const springY = useSpring(y, spring);

  const onPointerMove = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    // Measure the still wrapper, so the moving child cannot feed back into itself.
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left - box.width / 2) * strength);
    y.set((event.clientY - box.top - box.height / 2) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <span style={{ display: 'inline-flex' }} onPointerMove={onPointerMove} onPointerLeave={reset}>
      <motion.span style={{ display: 'inline-flex', x: springX, y: springY }}>{children}</motion.span>
    </span>
  );
}
