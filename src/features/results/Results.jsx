import Button from '@/components/ui/Button';
import CountUp from '@/components/ui/CountUp';
import Reveal from '@/components/ui/Reveal';
import TiltCard from '@/components/ui/TiltCard';
import { campaignStats } from '@/data/stats';
import styles from './Results.module.css';

export default function Results() {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="results-title">
      <div className="container">
        <Reveal className={styles.header}>
          <h2 id="results-title">
            One campaign video. <em>All organic.</em>
          </h2>
          <Button to={`/work/${campaignStats.slug}`}>Read the story</Button>
        </Reveal>

        <ul className={styles.grid}>
          {campaignStats.items.map((stat, index) => (
            <Reveal as="li" key={stat.label} delay={index * 0.12} y={60} scale={0.9}>
              <TiltCard max={10} className={styles.card}>
                <b>
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </b>
                {stat.label}
              </TiltCard>
            </Reveal>
          ))}
        </ul>

        <p className={styles.source}>{campaignStats.source}</p>
      </div>
    </section>
  );
}
