import covers from './covers';
import styles from './ProjectArtwork.module.css';

export const themeVars = ({ bg, fg, accent }) => ({ '--bg': bg, '--fg': fg, '--accent': accent });

/** A real screenshot or an illustration, on the project's colours (decorative). */
export default function ProjectArtwork({ project }) {
  const Cover = covers[project.cover];

  return (
    <div className={styles.artwork} style={themeVars(project.theme)} aria-hidden="true">
      <span className={styles.sun} />
      <span className={styles.ring} />
      {project.posts ? (
        <span className={styles.posts}>
          {project.posts.map((src) => (
            <img key={src} src={src} alt="" width="621" height="828" loading="lazy" />
          ))}
        </span>
      ) : project.image ? (
        <span className={styles.window}>
          <span className={styles.bar}>
            <i />
            <i />
            <i />
          </span>
          <img src={project.image} alt="" width="1440" height="900" loading="lazy" />
        </span>
      ) : (
        <svg className={styles.drawing} viewBox="0 0 800 600">
          <Cover />
        </svg>
      )}
    </div>
  );
}
