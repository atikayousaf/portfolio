import { motion, useReducedMotion } from 'framer-motion';
import Icon from '@/components/ui/Icon';
import { useScrollToHash } from '@/hooks/useScrollToHash';
import styles from './Layout.module.css';

const ease = [0.76, 0, 0.24, 1];

const page = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: 0.5, delay: 0.2 } },
  gone: { opacity: 0, transition: { duration: 0.35 } },
};

// The curtain lifts to reveal a new page and rises again to cover the old one.
const curtain = {
  hidden: { scaleY: 1, originY: 0 },
  shown: { scaleY: 0, originY: 0, transition: { duration: 0.6, ease } },
  gone: { scaleY: 1, originY: 1, transition: { duration: 0.45, ease } },
};

/**
 * One instance per route. `location` is passed in so that a page which is
 * animating out keeps its old value and does not scroll early.
 */
export default function PageTransition({ location, children }) {
  const reduceMotion = useReducedMotion();
  useScrollToHash(location);

  return (
    <motion.div initial="hidden" animate="shown" exit="gone">
      {!reduceMotion && (
        <motion.div className={styles.curtain} variants={curtain} aria-hidden="true">
          <Icon name="medical" size={48} />
        </motion.div>
      )}
      <motion.div variants={page}>{children}</motion.div>
    </motion.div>
  );
}
