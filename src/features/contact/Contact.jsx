import Reveal from '@/components/ui/Reveal';
import { profile } from '@/data/profile';
import ContactForm from './ContactForm';
import styles from './Contact.module.css';

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className={styles.panel}>
          <Reveal className={styles.pitch}>
            <h2>
              Ready to be the brand people <em>remember?</em>
            </h2>
            <p>Share your goals and where your pages are today. We will find the best first step.</p>
            <ul>
              {profile.email && (
                <li>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </li>
              )}
              <li>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  Message me on LinkedIn ↗
                </a>
              </li>
              {profile.phone && (
                <li>
                  <a href={`tel:${profile.phoneLink}`}>{profile.phone}</a>
                </li>
              )}
              {profile.location && <li>{profile.location}</li>}
            </ul>
          </Reveal>

          <Reveal delay={0.15}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
