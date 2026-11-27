import Reveal from './Reveal';
import styles from './SectionHeading.module.css';

export default function SectionHeading({ eyebrow, title, children }) {
  return (
    <Reveal className={styles.heading}>
      <div>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h2 className={styles.title}>{title}</h2>
      </div>
      {children && <p className={styles.lead}>{children}</p>}
    </Reveal>
  );
}
