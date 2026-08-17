import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi';
import { fadeUp } from '../animations/variants';

const qualitySignals = [
  {
    quote: 'Structured discovery, clear service mapping, and scope-first planning help every project start with the right direction.',
    name: 'Discovery Quality',
    role: 'Requirement clarity before execution',
  },
  {
    quote: 'The build approach keeps design, frontend architecture, deployment readiness, and business usefulness connected from day one.',
    name: 'Delivery Focus',
    role: 'Design, code, automation, and launch support',
  },
  {
    quote: 'Nexvora Tech guides visitors toward the right solution without inventing prices, timelines, client claims, or unsupported guarantees.',
    name: 'Trust Standard',
    role: 'Accurate guidance and transparent handoff',
  },
];

function Testimonials() {
  const [active, setActive] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      return undefined;
    }

    const interval = setInterval(() => {
      setActive((current) => (current + 1) % qualitySignals.length);
    }, 4800);
    return () => clearInterval(interval);
  }, [shouldReduceMotion]);

  const move = (direction) => {
    setActive((current) => (current + direction + qualitySignals.length) % qualitySignals.length);
  };

  return (
    <section className="bg-navy-deep py-24 sm:py-28">
      <div className="section-shell">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Quality signals</p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-normal text-textPrimary sm:text-5xl">
            Built for people who care about the first impression and the final deployment.
          </h2>
        </motion.div>

        <div className="relative mx-auto mt-14 max-w-4xl overflow-hidden rounded-md border border-white/10 bg-white/[0.055] backdrop-blur-xl p-6 shadow-lift sm:p-10">
          <div className="mb-7 flex gap-2 text-gold">
            {Array.from({ length: 5 }).map((_, index) => (
              <FiStar key={index} fill="currentColor" aria-hidden="true" />
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.figure
              key={active}
              initial={shouldReduceMotion ? false : { opacity: 0, x: 34 }}
              animate={{ opacity: 1, x: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, x: -34 }}
              transition={{ duration: 0.42, ease: 'easeOut' }}
            >
              <blockquote className="text-xl font-semibold leading-9 text-textPrimary sm:text-2xl">
                &quot;{qualitySignals[active].quote}&quot;
              </blockquote>
              <figcaption className="mt-8">
                <p className="font-bold text-accent">{qualitySignals[active].name}</p>
                <p className="mt-1 text-sm text-textSecondary">{qualitySignals[active].role}</p>
              </figcaption>
            </motion.figure>
          </AnimatePresence>

          <div className="mt-9 flex items-center justify-between gap-5">
            <div className="flex gap-2">
              {qualitySignals.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  aria-label={`Show quality signal ${index + 1}`}
                  onClick={() => setActive(index)}
                  className={`h-2.5 rounded-full transition-all ${index === active ? 'w-9 bg-accent' : 'w-2.5 bg-textSecondary/40 hover:bg-textSecondary/70'}`}
                />
              ))}
            </div>
            <div className="flex gap-3">
              <button type="button" aria-label="Previous quality signal" onClick={() => move(-1)} className="grid h-11 w-11 place-items-center rounded-md border border-accent/40 text-accent transition hover:bg-accent/10">
                <FiChevronLeft aria-hidden="true" />
              </button>
              <button type="button" aria-label="Next quality signal" onClick={() => move(1)} className="grid h-11 w-11 place-items-center rounded-md border border-accent/40 text-accent transition hover:bg-accent/10">
                <FiChevronRight aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
