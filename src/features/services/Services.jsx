import SectionHeading from '@/components/ui/SectionHeading';
import { services } from '@/data/services';
import ServiceCard from './ServiceCard';
import styles from './Services.module.css';

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Services"
          title={
            <>
              Everything your brand needs to <em>show up well</em>
            </>
          }
        >
          Pick one service or hand over the whole channel. Either way, the work ties back to a goal
          we agree on first.
        </SectionHeading>

        <ul className={styles.grid}>
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
}
