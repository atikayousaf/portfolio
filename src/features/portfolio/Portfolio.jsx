import { AnimatePresence, motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import { projects } from '@/data/projects';
import { strengths } from '@/data/strengths';
import ProjectCard from './ProjectCard';
import ProjectFilter from './ProjectFilter';
import { useProjectFilter } from './useProjectFilter';
import styles from './Portfolio.module.css';

export default function Portfolio() {
  const { categories, active, setActive, visible } = useProjectFilter(projects);

  return (
    <section id="work" className={`section ${styles.section}`}>
      <div className="container">
        <SectionHeading
          eyebrow="Portfolio"
          title={
            <>
              Work I’ve <em>delivered</em>
            </>
          }
        >
          Brands I market today, plus campaigns, events and websites. Open any project to see the story behind it.
        </SectionHeading>

        <div className={styles.strengths}>
          <p id="strengths-title">My strengths</p>
          <ul aria-labelledby="strengths-title">
            {strengths.map((strength) => (
              <li key={strength}>{strength}</li>
            ))}
          </ul>
        </div>

        <ProjectFilter categories={categories} active={active} onChange={setActive} />

        <motion.ul layout className={styles.grid}>
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <motion.li
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={project} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
