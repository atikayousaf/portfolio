import { AnimatePresence, motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import { projects } from '@/data/projects';
import ProjectCard from './ProjectCard';
import ProjectFilter from './ProjectFilter';
import { useProjectFilter } from './useProjectFilter';
import styles from './Portfolio.module.css';

export default function Portfolio() {
  const { categories, active, setActive, visible } = useProjectFilter(projects);
  const hasConcepts = projects.some((project) => project.isConcept);

  return (
    <section id="work" className={`section ${styles.section}`}>
      <div className="container">
        <SectionHeading
          eyebrow="Portfolio"
          title={
            <>
              Real work and ideas built to be <em>shared</em>
            </>
          }
        >
          Open any project to see the story behind it.
          {hasConcepts && ' Projects marked “Concept” are self-initiated work for fictional brands.'}
        </SectionHeading>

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
