import { Link, useParams } from 'react-router-dom';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import Reveal from '@/components/ui/Reveal';
import ProjectArtwork, { themeVars } from '@/features/portfolio/ProjectArtwork';
import { getProject, projects } from '@/data/projects';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import NotFoundPage from './NotFoundPage';
import styles from './ProjectPage.module.css';

function CaseStudy({ project }) {
  useDocumentTitle(project.brand);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  const facts = [
    ['Role', project.role],
    ['Industry', project.industry],
    [project.platforms ? 'Platforms' : 'Focus', project.platforms?.join(', ') ?? project.category],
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
          </p>
          <h1>{project.title}</h1>
          <p className={styles.summary}>{project.summary}</p>
          {project.url && (
            <div className={styles.visit}>
              <Button href={project.url} variant="ghost">
                {project.linkLabel ?? 'Visit website'}
              </Button>
            </div>
          )}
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

        {project.about && (
          <Reveal as="section" className={styles.block}>
            <h2>The client</h2>
            <p className={styles.lead}>{project.about}</p>
          </Reveal>
        )}

        {project.challenge && (
          <Reveal as="section" className={styles.block}>
            <h2>The challenge</h2>
            <p className={styles.lead}>{project.challenge}</p>
          </Reveal>
        )}

        <Reveal as="section" className={styles.block}>
          <h2>The work</h2>
          <ol className={styles.strategy}>
            {project.strategy.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </Reveal>

        {project.features && (
          <Reveal as="section" className={styles.block}>
            <h2>{project.featuresTitle ?? 'On the site today'}</h2>
            <ul className={styles.deliverables}>
              {project.features.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        )}

        <Reveal as="section" className={styles.block}>
          <h2>Deliverables</h2>
          <ul className={styles.deliverables}>
            {project.deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>

        {project.results && (
          <Reveal as="section" className={styles.block}>
            <h2>Results</h2>
            <div>
              <ul className={styles.results}>
                {project.results.map((result) => (
                  <li key={result.label}>
                    <b>{result.value}</b>
                    <span>{result.label}</span>
                  </li>
                ))}
              </ul>
              {project.note && <p className={styles.note}>{project.note}</p>}
            </div>
          </Reveal>
        )}

        {project.takeaway && (
          <Reveal as="section" className={styles.block}>
            <h2>Takeaway</h2>
            <p className={styles.lead}>{project.takeaway}</p>
          </Reveal>
        )}

        {project.gallery && (
          <Reveal as="section" className={`${styles.gallery} ${project.portraitGallery ? styles.portrait : ''}`}>
            <h2>A closer look</h2>
            <div>
              {project.gallery.map((shot) => (
                <figure key={shot.src}>
                  <img
                    src={shot.src}
                    alt={shot.caption}
                    width={project.portraitGallery ? 621 : 1440}
                    height={project.portraitGallery ? 828 : 900}
                    loading="lazy"
                  />
                  <figcaption>{shot.caption}</figcaption>
                </figure>
              ))}
            </div>
            <p className={styles.note}>
              {project.galleryNote ??
                'Screenshots taken in December 2026. The site may have changed since the work was delivered.'}
            </p>
          </Reveal>
        )}

        <div className={styles.actions}>
          <Button to="/#contact">Plan something like this</Button>
          <Button to={`/work/${next.slug}`} variant="ghost">
            Next project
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
