import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { profile } from '@/data/profile';
import styles from './About.module.css';

// Core competencies, as listed on the résumé.
const principles = [
  'Marketing strategy',
  'Meta Ads',
  'Brand management',
  'Social media',
  'Content marketing',
  'Research & analytics',
  'Team leadership',
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="About"
          title={
            <>
              Meet <em>{profile.firstName}</em>
            </>
          }
        />

        <div className={styles.grid}>
          <Reveal className={styles.portrait}>
            {profile.photo ? (
              <img src={profile.photo} alt={`Portrait of ${profile.name}`} />
            ) : (
              <span aria-hidden="true">
                {profile.name
                  .split(' ')
                  .map((part) => part[0])
                  .join('')}
              </span>
            )}
            <p>
              <b>{profile.name}</b>
              {[profile.role, profile.location].filter(Boolean).join(' · ')}
            </p>
          </Reveal>

          <Reveal delay={0.15} className={styles.story}>
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <ul className={styles.principles}>
              {principles.map((principle) => (
                <li key={principle}>{principle}</li>
              ))}
            </ul>
            <div>
              <Button href={profile.linkedin} variant="ghost">
                Connect on LinkedIn
              </Button>
            </div>
          </Reveal>
        </div>

        <ol className={styles.journey} aria-label="Experience and education">
          {profile.journey.map((entry) => (
            <Reveal as="li" key={`${entry.org}-${entry.period}`}>
              <span>{entry.period}</span>
              <div>
                <h3>{entry.title}</h3>
                <p className={styles.org}>{entry.org}</p>
                {entry.summary && <p>{entry.summary}</p>}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
