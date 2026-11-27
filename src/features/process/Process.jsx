import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { processSteps } from '@/data/process';
import styles from './Process.module.css';

export default function Process() {
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 60%'] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 110, damping: 24 });

  return (
    <section id="process" className={`section ${styles.section}`}>
      <div className="container">
        <SectionHeading
          eyebrow="Process"
          title={
            <>
              A calm system behind <em>loud results</em>
            </>
          }
        >
          You always know what is happening, what is coming next and why.
        </SectionHeading>

        <div ref={listRef} className={styles.timeline}>
          <motion.span className={styles.line} style={{ scaleY: lineScale }} aria-hidden="true" />
          <ol>
            {processSteps.map((step, index) => (
              <Reveal as="li" key={step.title} className={styles.step}>
                <span className={styles.number}>{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p className={styles.timing}>{step.timing}</p>
                </div>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
