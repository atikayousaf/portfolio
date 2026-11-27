import { motion } from 'framer-motion';

/** Fades and lifts its content the first time it enters the viewport. */
export default function Reveal({ as = 'div', delay = 0, y = 32, scale = 1, children, ...rest }) {
  const Component = motion[as];

  return (
    <Component
      initial={{ opacity: 0, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Component>
  );
}
