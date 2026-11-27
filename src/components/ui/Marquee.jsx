import styles from './Marquee.module.css';

/** Endless ticker. The list is rendered twice so the loop has no visible seam. */
export default function Marquee({ items, label }) {
  return (
    <div className={styles.marquee} role="region" aria-label={label}>
      <div className={styles.track}>
        {[false, true].map((isCopy) => (
          <ul key={String(isCopy)} className={styles.group} aria-hidden={isCopy || undefined}>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
