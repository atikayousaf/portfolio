import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import styles from './CursorFollower.module.css';

const FINE_POINTER = '(hover: hover) and (pointer: fine)';

/**
 * Soft glow and ring that trail the mouse. The normal cursor stays visible.
 * Renders only for mouse users who have not asked for reduced motion.
 */
export default function CursorFollower() {
  const reduceMotion = useReducedMotion();
  const [enabled] = useState(() => window.matchMedia(FINE_POINTER).matches);
  const [mode, setMode] = useState('hidden');
  const [pressed, setPressed] = useState(false);
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const ringX = useSpring(x, { stiffness: 420, damping: 32 });
  const ringY = useSpring(y, { stiffness: 420, damping: 32 });
  const glowX = useSpring(x, { stiffness: 70, damping: 20 });
  const glowY = useSpring(y, { stiffness: 70, damping: 20 });
  const active = enabled && !reduceMotion;

  useEffect(() => {
    if (!active) return undefined;

    const onMove = (event) => {
      if (event.pointerType !== 'mouse') return;
      x.set(event.clientX);
      y.set(event.clientY);
      const { target } = event;
      if (target.closest('input, textarea, select')) setMode('hidden');
      else setMode(target.closest('a, button') ? 'link' : 'idle');
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setMode('hidden');
    const root = document.documentElement;

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    root.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      root.removeEventListener('pointerleave', onLeave);
    };
  }, [active, x, y]);

  if (!active) return null;

  const visible = mode !== 'hidden';
  const scale = (mode === 'link' ? 1.7 : 1) * (pressed ? 0.75 : 1);

  return (
    <div aria-hidden="true">
      <motion.div className={styles.anchor} style={{ x: glowX, y: glowY }}>
        <motion.span className={styles.glow} animate={{ opacity: visible ? 1 : 0 }} />
      </motion.div>
      <motion.div className={styles.anchor} style={{ x: ringX, y: ringY }}>
        <motion.span
          className={styles.ring}
          data-mode={mode}
          animate={{ opacity: visible ? 1 : 0, scale }}
          transition={{ duration: 0.2 }}
        />
      </motion.div>
    </div>
  );
}
