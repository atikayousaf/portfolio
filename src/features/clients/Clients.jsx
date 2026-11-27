import Icon from '@/components/ui/Icon';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import TiltCard from '@/components/ui/TiltCard';
import { clients } from '@/data/clients';
import styles from './Clients.module.css';

export default function Clients() {
  if (!clients.length) return null;

  return (
    <section id="clients" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Clients"
          title={
            <>
              Brands I <em>work with</em>
            </>
          }
        >
          From clinics and rehabilitation to software and celebrations. Visit their pages to see them
          in action.
        </SectionHeading>

        <ul className={styles.grid}>
          {clients.map((client, index) => (
            <Reveal as="li" key={client.id} delay={(index % 2) * 0.15} y={60} scale={0.92}>
              <TiltCard as="article" max={5} className={styles.card}>
                <header>
                  <span className={styles.monogram} aria-hidden="true">
                    {client.monogram}
                  </span>
                  <div>
                    <p className={styles.sector}>
                      {client.isMedical && <Icon name="medical" size={14} />}
                      {client.sector}
                    </p>
                    <h3>{client.name}</h3>
                    {client.location && <p className={styles.location}>{client.location}</p>}
                  </div>
                </header>
                <p>{client.summary}</p>
                <ul className={styles.services} aria-label="Specialities">
                  {client.services.map((service) => (
                    <li key={service}>{service}</li>
                  ))}
                </ul>
                <div className={styles.links}>
                  <a href={client.instagram} target="_blank" rel="noreferrer">
                    Instagram ↗<span className="sr-only"> for {client.name}</span>
                  </a>
                  {client.website && (
                    <a href={client.website} target="_blank" rel="noreferrer">
                      Website ↗<span className="sr-only"> for {client.name}</span>
                    </a>
                  )}
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
