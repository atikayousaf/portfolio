import { Link, useParams } from 'react-router-dom';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import Reveal from '@/components/ui/Reveal';
import ContentMix from '@/features/portfolio/ContentMix';
import ProjectArtwork, { themeVars } from '@/features/portfolio/ProjectArtwork';
import { getProject, projects } from '@/data/projects';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import NotFoundPage from './NotFoundPage';
import styles from './ProjectPage.module.css';

function CaseStudy({ project }) {
  useDocumentTitle(project.brand);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  const facts = [
    ['Industry', project.industry],
    ['Focus', project.category],
    ['Platforms', project.platforms.join(', ')],
    ['Timeline', project.timeline],
  ];

  return (
    <article className={styles.page} style={themeVars(project.theme)}>
      <div className="container">
        <Link to="/#work" className={styles.back}>
          <Icon name="back" size={16} /> All projects
        </Link>

        <Reveal className={styles.header}>
          <p className={styles.eyebrow}>
            {project.brand}
            {project.isConcept && ' · Concept project'}
          </p>
          <h1>{project.title}</h1>
        </Reveal>

        <Reveal delay={0.1} className={styles.cover}>
          <ProjectArtwork project={project} />
        </Reveal>

        <dl className={styles.facts}>
          {facts.map(([term, value]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        {project.challenge && (
          <Reveal as="section" className={styles.block}>
            <h2>The challenge</h2>
            <p className={styles.lead}>{project.challenge}</p>
          </Reveal>
        )}

        <Reveal as="section" className={styles.block}>
          <h2>{project.isConcept ? 'The strategy' : 'The work'}</h2>
          <ol className={styles.strategy}>
            {project.strategy.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </Reveal>

        {project.pillars && (
          <Reveal as="section" className={styles.block}>
            <h2>Content mix</h2>
            <ContentMix pillars={project.pillars} />
          </Reveal>
        )}

        {project.isConcept && (
          <Reveal as="section" className={styles.block}>
            <h2>Sample posts</h2>
            <ul className={styles.posts}>
              {project.posts.map((post) => (
                <li key={post.hook}>
                  <span>{post.format}</span>
                  <p>{post.hook}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        {project.goals && (
          <Reveal as="section" className={styles.block}>
            <h2>{project.isConcept ? 'Success targets' : 'Results'}</h2>
            <div>
              <ul className={styles.goals}>
                {project.goals.map((goal) => (
                  <li key={goal.label}>
                    <b>{goal.target}</b>
                    <span>{goal.label}</span>
                  </li>
                ))}
              </ul>
              <p className={styles.note}>
                {project.isConcept
                  ? 'These are planning targets for a concept brief, not measured results.'
                  : project.note}
              </p>
            </div>
          </Reveal>
        )}

        <div className={styles.actions}>
          <Button to="/#contact">Plan something like this</Button>
          <Button to={`/work/${next.slug}`} variant="ghost">
            Next: {next.brand}
          </Button>
        </div>
      </div>
    </article>
  );
}

export default function ProjectPage() {
  const { slug } = useParams();
  const project = getProject(slug);

  // `key` replays the entrance animations when moving between projects.
  return project ? <CaseStudy key={slug} project={project} /> : <NotFoundPage />;
}
