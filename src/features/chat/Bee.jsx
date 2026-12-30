import styles from './Bee.module.css';

/** The chat mascot, a bee for social “buzz”. Drawn for this site; decorative. */
export default function Bee({ className = '' }) {
  return (
    <svg className={`${styles.bee} ${className}`} viewBox="0 0 64 64" aria-hidden="true">
      <g className={styles.body}>
        <ellipse className={`${styles.wing} ${styles.back}`} cx="24" cy="18" rx="8" ry="13" />
        <path d="M12 37 4 40l8 4Z" fill="#231942" />
        <ellipse cx="30" cy="40" rx="20" ry="15" fill="#ffd23f" />
        <path
          d="M20 27c-4 8-4 18 0 26M31 25c-3 9-3 21 0 30"
          stroke="#231942"
          strokeWidth="5"
          fill="none"
        />
        <ellipse className={styles.wing} cx="34" cy="17" rx="8" ry="14" />
        <path
          d="M46 25c0-6 2-10 6-12M51 27c2-5 5-7 9-7"
          stroke="#231942"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="52" cy="13" r="2.6" fill="#231942" />
        <circle cx="60" cy="20" r="2.6" fill="#231942" />
        <circle cx="47" cy="37" r="13" fill="#ffd23f" />
        <g className={styles.eyes}>
          <circle cx="44" cy="35" r="2.8" fill="#231942" />
          <circle cx="53" cy="35" r="2.8" fill="#231942" />
          <circle cx="45" cy="34" r="0.9" fill="#fff" />
          <circle cx="54" cy="34" r="0.9" fill="#fff" />
        </g>
        <path d="M45 42q3.500 3.500 7 0" stroke="#231942" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <circle cx="41.500" cy="41" r="2.200" fill="#ff7aa8" opacity="0.8" />
        <circle cx="56" cy="41" r="2.200" fill="#ff7aa8" opacity="0.8" />
      </g>
    </svg>
  );
}
