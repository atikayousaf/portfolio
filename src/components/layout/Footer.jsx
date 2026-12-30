import { Link } from 'react-router-dom';
import { navLinks } from '@/data/navigation';
import { profile } from '@/data/profile';
import styles from './Footer.module.css';

export default function Footer() {
  const socials = [{ label: 'LinkedIn', href: profile.linkedin }, ...profile.socials];

  return (
    <footer className={styles.footer}>
      <div className="container">
        <p className={styles.wordmark} aria-hidden="true">
          {profile.name}
        </p>
        <div className={styles.row}>
          <p>
            © {new Date().getFullYear()} {profile.name}. {profile.role}.
          </p>
          <ul>
            {navLinks.map((link) => (
              <li key={link.id}>
                <Link to={`/#${link.id}`}>{link.label}</Link>
              </li>
            ))}
            {profile.email && (
              <li>
                <a href={`mailto:${profile.email}`}>Email</a>
              </li>
            )}
            {socials.map((social) => (
              <li key={social.label}>
                <a href={social.href} target="_blank" rel="noreferrer">
                  {social.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
