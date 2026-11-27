import { motion } from 'framer-motion';
import styles from './Heartbeat.module.css';

const trace =
  'M0 40H250l18-12 18 12h40l14 16 22-52 24 64 18-28h50l22-16 24 16H760l18-12 18 12h40l14 16 22-52 24 64 18-28H1200';

/** Decorative ECG line that draws itself when scrolled into view. */
export default function Heartbeat() {
  return (
    <div className={styles.heartbeat} aria-hidden="true">
      <svg viewBox="0 0 1200 80" preserveAspectRatio="none">
        <motion.path
          d={trace}
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2.4, ease: 'easeInOut' }}
        />
      </svg>
    </div>
  );
}
