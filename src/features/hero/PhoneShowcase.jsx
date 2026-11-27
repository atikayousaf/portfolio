import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Icon from '@/components/ui/Icon';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';
import styles from './PhoneShowcase.module.css';

const feed = projects.slice(0, 4);

const chips = [
  { icon: 'chart', text: '211K+ campaign views', className: 'chipOne' },
  { icon: 'heart', text: '700+ followers in 24h', className: 'chipTwo' },
  { icon: 'chat', text: '10K LinkedIn followers', className: 'chipThree' },
];

/** Tilting phone with an auto-scrolling feed built from the portfolio data. */
export default function PhoneShowcase() {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-14, 14]), { stiffness: 120 });
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [10, -10]), { stiffness: 120 });

  const onPointerMove = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - box.left) / box.width - 0.5);
    pointerY.set((event.clientY - box.top) / box.height - 0.5);
  };

  const onPointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.div
      className={styles.stage}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
    >
      <motion.div className={styles.phone} style={{ rotateX, rotateY }}>
        <div className={styles.screen}>
          <div className={styles.appBar}>
            {profile.avatar ? (
              <img className={styles.avatar} src={profile.avatar} alt="" />
            ) : (
              <span className={styles.avatar}>{profile.firstName[0]}</span>
            )}
            <span>
              <b>{profile.name}</b>
              <small>{profile.role}</small>
            </span>
          </div>

          <div className={styles.viewport}>
            <div className={styles.feed}>
              {[...feed, ...feed].map((post, index) => (
                <article key={`${post.slug}-${index}`} className={styles.post}>
                  <div
                    className={styles.art}
                    style={{ '--bg': post.theme.bg, '--fg': post.theme.fg, '--accent': post.theme.accent }}
                  >
                    <small>{post.brand}</small>
                    <p>{post.headline}</p>
                  </div>
                  <div className={styles.postActions}>
                    <Icon name="heart" size={18} />
                    <Icon name="chat" size={18} />
                    <Icon name="send" size={18} />
                    <Icon name="bookmark" size={18} className={styles.save} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {chips.map((chip) => (
        <div key={chip.text} className={`${styles.chip} ${styles[chip.className]}`}>
          <span>
            <Icon name={chip.icon} size={16} />
          </span>
          {chip.text}
        </div>
      ))}
    </motion.div>
  );
}
