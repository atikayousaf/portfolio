import Icon from '@/components/ui/Icon';
import Reveal from '@/components/ui/Reveal';
import TiltCard from '@/components/ui/TiltCard';
import styles from './Services.module.css';

export default function ServiceCard({ service, index }) {
  return (
    <Reveal as="li" delay={(index % 3) * 0.12} y={60} scale={0.92} className={service.featured ? styles.featured : undefined}>
      <TiltCard as="article" glare={false} className={styles.card}>
        <span className={styles.icon}>
          <Icon name={service.icon} />
        </span>
        <h3>{service.title}</h3>
        <p>{service.summary}</p>
        <ul className={styles.deliverables}>
          {service.deliverables.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </TiltCard>
    </Reveal>
  );
}
