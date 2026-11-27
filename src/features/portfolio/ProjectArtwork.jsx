import Icon from '@/components/ui/Icon';
import styles from './ProjectArtwork.module.css';

export const themeVars = ({ bg, fg, accent }) => ({ '--bg': bg, '--fg': fg, '--accent': accent });

/** Campaign poster generated from project data (decorative). */
export default function ProjectArtwork({ project }) {
  const [first, second] = project.posts;

  return (
    <div className={styles.artwork} style={themeVars(project.theme)} aria-hidden="true">
      <span className={styles.sun} />
      <span className={styles.ring} />

      <div className={styles.poster}>
        <small>{project.brand}</small>
        <p>{project.headline}</p>
        <div>
          <Icon name="heart" size={16} />
          <Icon name="chat" size={16} />
          <Icon name="send" size={16} />
        </div>
      </div>

      <span className={`${styles.tag} ${styles.tagTop}`}>
        {first.format} · {first.hook}
      </span>
      <span className={`${styles.tag} ${styles.tagBottom}`}>
        {second.format} · {second.hook}
      </span>
    </div>
  );
}
