import { useLocation, useOutlet } from 'react-router-dom';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import Navbar from './Navbar';
import BackToTop from './BackToTop';
import CursorFollower from './CursorFollower';
import Footer from './Footer';
import PageTransition from './PageTransition';
import ChatBot from '@/features/chat/ChatBot';
import styles from './Layout.module.css';

export default function Layout() {
  const { scrollYProgress } = useScroll();
  const location = useLocation();
  const outlet = useOutlet();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <motion.div className={styles.progress} style={{ scaleX: scrollYProgress }} aria-hidden="true" />
      <CursorFollower />
      <Navbar />
      <main id="main" tabIndex={-1} className={styles.main}>
        <AnimatePresence mode="wait">
          <PageTransition key={location.pathname} location={location}>
            {outlet}
          </PageTransition>
        </AnimatePresence>
      </main>
      <Footer />
      <BackToTop />
      <ChatBot />
    </>
  );
}
