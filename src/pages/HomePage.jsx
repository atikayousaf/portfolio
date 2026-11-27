import Marquee from '@/components/ui/Marquee';
import About from '@/features/about/About';
import Clients from '@/features/clients/Clients';
import Contact from '@/features/contact/Contact';
import Hero from '@/features/hero/Hero';
import Portfolio from '@/features/portfolio/Portfolio';
import Process from '@/features/process/Process';
import Results from '@/features/results/Results';
import Services from '@/features/services/Services';
import Testimonials from '@/features/testimonials/Testimonials';
import Heartbeat from '@/components/ui/Heartbeat';
import { platforms } from '@/data/navigation';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export default function HomePage() {
  useDocumentTitle();

  return (
    <>
      <Hero />
      <Marquee items={platforms} label="Social platforms" />
      <Results />
      <Heartbeat />
      <Clients />
      <Heartbeat />
      <Services />
      <Portfolio />
      <Process />
      <Testimonials />
      <About />
      <Contact />
    </>
  );
}
