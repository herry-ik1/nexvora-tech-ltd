import { motion } from 'framer-motion';
import { FiClipboard, FiCode, FiCpu, FiUploadCloud } from 'react-icons/fi';
import { cardVariant, fadeUp, staggerContainer } from '../animations/variants';

const steps = [
  {
    icon: FiClipboard,
    title: 'Discover',
    copy: 'Goals, audience, services, content, integrations, and launch constraints are clarified first.',
  },
  {
    icon: FiCpu,
    title: 'Prototype',
    copy: 'UX flows, visual direction, AI or dashboard requirements, and conversion paths are shaped quickly.',
  },
  {
    icon: FiCode,
    title: 'Build',
    copy: 'React, Tailwind, Framer Motion, secure headers, responsive UI, and clean deployment config come together.',
  },
  {
    icon: FiUploadCloud,
    title: 'Launch',
    copy: 'Final checks, Vercel or Netlify deployment, GitHub-ready files, and handoff guidance are prepared.',
  },
];

function Process() {
  return (
    <section id="process" className="relative bg-navy-deep py-24 sm:py-28">
      <div className="section-shell">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} className="max-w-3xl">
          <p className="eyebrow">Delivery flow</p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-normal text-textPrimary sm:text-5xl">
            A focused process that keeps startup launches calm and clear.
          </h2>
        </motion.div>

        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.18 }} className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.article key={step.title} variants={cardVariant} className="rounded-md border border-white/10 bg-white/[0.055] backdrop-blur-xl p-6 shadow-card">
                <div className="flex items-center justify-between gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-md border border-accent/25 bg-accent/10 text-accent">
                    <Icon aria-hidden="true" />
                  </span>
                  <span className="font-display text-sm font-bold text-textSecondary">Step {index + 1}</span>
                </div>
                <h3 className="mt-7 text-xl font-bold text-textPrimary">{step.title}</h3>
                <p className="mt-4 text-sm leading-7 text-textSecondary">{step.copy}</p>
                <div className="mt-6 h-1.5 rounded-sm bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(index + 1) * 25}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.75, ease: 'easeOut' }}
                    className="h-full rounded-sm bg-accent"
                  />
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default Process;
