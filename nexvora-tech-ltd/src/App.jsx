import { lazy, Suspense } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { pageTransition } from './animations/variants';
import ErrorBoundary from './components/ErrorBoundary';

const Navbar = lazy(() => import('./components/Navbar'));
const Hero = lazy(() => import('./components/Hero'));
const Services = lazy(() => import('./components/Services'));
const Process = lazy(() => import('./components/Process'));
const About = lazy(() => import('./components/About'));
const Testimonials = lazy(() => import('./components/Testimonials'));
const Footer = lazy(() => import('./components/Footer'));
const NexvoraAI = lazy(() => import('./components/NexvoraAI'));

function App() {
  return (
    <ErrorBoundary>
      <AnimatePresence mode="wait">
        <motion.div
          key="nexvora-home"
          variants={pageTransition}
          initial="initial"
          animate="animate"
          exit="exit"
          className="min-h-screen overflow-hidden bg-navy-primary font-sans text-textPrimary"
        >
          <Suspense fallback={<div className="min-h-screen bg-navy-primary" />}>
            <Navbar />
            <main>
              <Hero />
              <Services />
              <Process />
              <About />
              <Testimonials />
            </main>
            <Footer />
            <NexvoraAI />
          </Suspense>
        </motion.div>
      </AnimatePresence>
    </ErrorBoundary>
  );
}

export default App;
