import { motion } from 'framer-motion';
import styles from './ContentMix.module.css';

/** Horizontal bars showing how the content calendar is split. */
export default function ContentMix({ pillars }) {
  return (
    <ul className={styles.list}>
      {pillars.map((pillar, index) => (
        <li key={pillar.name}>
          <div className={styles.label}>
            <span>{pillar.name}</span>
            <b>{pillar.share}%</b>
          </div>
          <div className={styles.track} aria-hidden="true">
            <motion.span
              initial={{ width: 0 }}
              whileInView={{ width: `${pillar.share}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
