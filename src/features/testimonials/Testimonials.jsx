import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Icon from '@/components/ui/Icon';
import SectionHeading from '@/components/ui/SectionHeading';
import { testimonials } from '@/data/testimonials';
import styles from './Testimonials.module.css';

const DELAY = 7000;

const slide = {
  enter: (direction) => ({ opacity: 0, x: direction * 80 }),
  center: { opacity: 1, x: 0 },
  exit: (direction) => ({ opacity: 0, x: direction * -80 }),
};

export default function Testimonials() {
  const [[index, direction], setSlide] = useState([0, 1]);
  const [paused, setPaused] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const reduceMotion = useReducedMotion();
  const count = testimonials.length;
  const playing = count > 1 && !paused && !engaged && !reduceMotion;

  const go = (next, step) => setSlide([(next + count) % count, step]);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setTimeout(() => setSlide([(index + 1) % count, 1]), DELAY);
    return () => clearTimeout(timer);
  }, [playing, index, count]);

  if (!count) return null;

  const current = testimonials[index];
  const hasSamples = testimonials.some((item) => item.isSample);

  return (
    <section id="testimonials" className={`section ${styles.section}`}>
      <div className="container">
        <SectionHeading
          eyebrow="Testimonials"
          title={
            <>
              Kind words, <em>healthy brands</em>
            </>
          }
        >
          {hasSamples
            ? 'Sample wording that shows the layout. Real client feedback will replace it.'
            : 'What it is like to work together.'}
        </SectionHeading>

        {/* Autoplay waits while the visitor is hovering or using the controls. */}
        <div
          className={styles.carousel}
          onPointerEnter={() => setEngaged(true)}
          onPointerLeave={() => setEngaged(false)}
          onFocus={() => setEngaged(true)}
          onBlur={() => setEngaged(false)}
        >
          <div className={styles.stage} aria-live={playing ? 'off' : 'polite'}>
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.figure
                key={current.id}
                className={styles.card}
                custom={direction}
                variants={slide}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className={styles.mark} aria-hidden="true">
                  “
                </span>
                <blockquote>{current.quote}</blockquote>
                <figcaption>
                  <b>{current.name}</b>
                  <span>{current.role}</span>
                  {current.isSample && <em>Sample</em>}
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {count > 1 && (
            <div className={styles.controls}>
              <button type="button" aria-label="Previous testimonial" onClick={() => go(index - 1, -1)}>
                <Icon name="back" size={18} />
              </button>
              <div className={styles.dots}>
                {testimonials.map((item, position) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Show testimonial ${position + 1}`}
                    aria-current={position === index}
                    onClick={() => go(position, position > index ? 1 : -1)}
                  />
                ))}
              </div>
              <button type="button" aria-label="Next testimonial" onClick={() => go(index + 1, 1)}>
                <Icon name="arrow" size={18} />
              </button>
              {!reduceMotion && (
                <button
                  type="button"
                  aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
                  onClick={() => setPaused((value) => !value)}
                >
                  <Icon name={paused ? 'play' : 'pause'} size={18} />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
