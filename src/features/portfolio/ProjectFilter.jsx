import { motion } from 'framer-motion';
import styles from './Portfolio.module.css';

export default function ProjectFilter({ categories, active, onChange }) {
  return (
    <div className={styles.filters} role="group" aria-label="Filter projects">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={styles.filter}
          aria-pressed={category === active}
          onClick={() => onChange(category)}
        >
          {category === active && (
            <motion.span layoutId="filter-pill" className={styles.pill} />
          )}
          <span>{category}</span>
        </button>
      ))}
    </div>
  );
}
