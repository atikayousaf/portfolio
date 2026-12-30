import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import { profile } from '@/data/profile';
import PhoneShowcase from './PhoneShowcase';
import styles from './Hero.module.css';

const container = { show: { transition: { staggerChildren: 0.1, delayChildren: 0.45 } } };
const item = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

const crosses = [
  { top: '17%', left: '46%', size: 34, delay: 0.8 },
  { top: '78%', left: '52%', size: 22, delay: 1.1 },
  { top: '82%', left: '4%', size: 28, delay: 1.4 },
  { top: '22%', left: '93%', size: 20, delay: 1.7 },
];

export default function Hero() {
  return (
    <section className={styles.hero}>
      {crosses.map((cross) => (
        <motion.span
          key={cross.top}
          className={styles.cross}
          style={{ top: cross.top, left: cross.left }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.5, scale: 1, y: [0, -16, 0], rotate: [0, 12, 0] }}
          transition={{
            default: { duration: 0.8, delay: cross.delay },
            y: { duration: 7, delay: cross.delay, repeat: Infinity, ease: 'easeInOut' },
            rotate: { duration: 9, delay: cross.delay, repeat: Infinity, ease: 'easeInOut' },
          }}
          aria-hidden="true"
        >
          <Icon name="medical" size={cross.size} />
        </motion.span>
      ))}
      <div className={`container ${styles.grid}`}>
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p variants={item} className={styles.badge}>
            <span className={styles.pulse} />
            {profile.headline} · {profile.location}
          </motion.p>
          <motion.h1 variants={item} className={styles.title}>
            Stories that make people <em>stop scrolling.</em>
          </motion.h1>
          <motion.p variants={item} className={styles.intro}>
            <strong>
              Hi, I’m {profile.name} — {profile.role.toLowerCase()}.
            </strong>{' '}
            {profile.intro}
          </motion.p>
          <motion.div variants={item} className={styles.actions}>
            <Button to="/#contact">Work with me</Button>
            <Button to="/#work" variant="ghost">
              See the work
            </Button>
          </motion.div>
        </motion.div>

        <PhoneShowcase />
      </div>
    </section>
  );
}
