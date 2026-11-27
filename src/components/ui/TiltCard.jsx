import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import styles from './TiltCard.module.css';

const spring = { stiffness: 180, damping: 18 };

/**
 * Card that leans towards the mouse and lifts on hover. It also exposes the
 * pointer position as `--x` / `--y` for light effects. Touch input and reduced
 * motion get a still card.
 */
export default function TiltCard({ as = 'div', max = 7, glare = true, className = '', children, ...rest }) {
  const Component = motion[as];
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [max, -max]), spring);
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-max, max]), spring);

  const onPointerMove = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const card = event.currentTarget;
    const box = card.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    card.style.setProperty('--x', `${x}px`);
    card.style.setProperty('--y', `${y}px`);
    pointerX.set(x / box.width - 0.5);
    pointerY.set(y / box.height - 0.5);
  };

  const onPointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <Component
      className={`${styles.tilt} ${className}`}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      whileHover={reduceMotion ? undefined : { y: -8 }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      {...rest}
    >
      {children}
      {glare && <span className={styles.glare} aria-hidden="true" />}
    </Component>
  );
}
