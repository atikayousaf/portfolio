import { Link } from 'react-router-dom';
import Icon from '@/components/ui/Icon';
import TiltCard from '@/components/ui/TiltCard';
import ProjectArtwork from './ProjectArtwork';
import styles from './Portfolio.module.css';

export default function ProjectCard({ project }) {
  return (
    <Link to={`/work/${project.slug}`} className={styles.card}>
      <TiltCard className={styles.art}>
        <ProjectArtwork project={project} />
      </TiltCard>
      <div className={styles.meta}>
        <p>
          {project.industry} · {project.category}
          {project.isConcept && <span className={styles.concept}>Concept</span>}
        </p>
        <h3>{project.title}</h3>
        <span className={styles.more}>
          View case study <Icon name="arrow" size={16} />
        </span>
      </div>
    </Link>
  );
}
