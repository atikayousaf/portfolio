import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import ThemeToggle from '@/components/ui/ThemeToggle';
import { navLinks } from '@/data/navigation';
import { profile } from '@/data/profile';
import { useActiveSection } from '@/hooks/useActiveSection';
import styles from './Navbar.module.css';

const sectionIds = navLinks.map((link) => link.id);

export default function Navbar() {
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const links = navLinks.map((link) => (
    <li key={link.id}>
      <Link
        to={`/#${link.id}`}
        aria-current={link.id === active ? 'location' : undefined}
        onClick={close}
      >
        {link.label}
      </Link>
    </li>
  ));

  return (
    <header className={styles.header}>
      <nav className={styles.bar} aria-label="Main">
        <Link to="/" className={styles.logo} onClick={close}>
          {profile.firstName}
          <span>.</span>
        </Link>

        <ul className={styles.links}>{links}</ul>

        <div className={styles.actions}>
          <ThemeToggle />

          <div className={styles.cta}>
            <Button to="/#contact">Let’s talk</Button>
          </div>

          <button
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            id="mobile-menu"
            className={styles.sheet}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
          >
            {links}
            <li>
              <Link to="/#contact" onClick={close}>
                Let’s talk
              </Link>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
