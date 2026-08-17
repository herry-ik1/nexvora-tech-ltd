import { animate, motion, useMotionValue, useTransform } from 'framer-motion';
import { useEffect } from 'react';
import PropTypes from 'prop-types';
import { FiCheckCircle, FiShield, FiTrendingUp, FiUsers } from 'react-icons/fi';
import { cardVariant, fadeUp, staggerContainer } from '../animations/variants';
import { useSectionInView } from '../hooks/useSectionInView';

const stats = [
  { label: 'Pilot Projects', value: 6, suffix: '+', icon: FiTrendingUp },
  { label: 'Startup Partner', value: 1, suffix: '', icon: FiUsers },
  { label: 'Founder Vision', value: 1, suffix: 'x', icon: FiShield },
];

const strengths = [
  'Founder-led strategy and direct communication',
  'AI chatbot, Power BI, graphics, web, app, and cloud services in one place',
  'Security-aware deployment setup with responsive, animation-rich frontend craft',
];

function Counter({ value, suffix, start }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => `${Math.round(latest)}${suffix}`);

  useEffect(() => {
    if (!start) {
      return undefined;
    }

    const controls = animate(count, value, {
      type: 'spring',
      stiffness: 70,
      damping: 18,
      mass: 0.8,
      duration: 1.6,
    });
    return controls.stop;
  }, [count, start, value]);

  return <motion.span>{rounded}</motion.span>;
}

Counter.propTypes = {
  value: PropTypes.number.isRequired,
  suffix: PropTypes.string.isRequired,
  start: PropTypes.bool.isRequired,
};

function About() {
  const { ref, isInView } = useSectionInView();

  return (
    <section id="about" className="relative bg-navy-primary py-24 sm:py-28">
      <div className="section-shell grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
          <p className="eyebrow">About Nexvora</p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-normal text-textPrimary sm:text-5xl">
            A young startup with a sharp product eye and founder-level ownership.
          </h2>
          <p className="mt-6 text-base leading-8 text-textSecondary sm:text-lg">
            Nexvora Tech LTD is founded by Haris Sabir to help businesses move from idea to launch with clean engineering, useful automation, polished visuals, and deployment-ready execution. The company is early, focused, and built around one promise: make digital products feel credible from the first screen.
          </p>
          <div className="mt-8 grid gap-4">
            {strengths.map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-md border border-white/10 bg-white/[0.055] p-4 text-sm font-semibold leading-7 text-textPrimary">
                <FiCheckCircle className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          className="rounded-md border border-white/10 bg-white/[0.055] backdrop-blur-xl p-5 shadow-lift"
        >
          <div className="border-b border-white/10 pb-5">
            <p className="eyebrow">Startup dashboard</p>
            <h3 className="mt-2 font-display text-2xl font-bold text-textPrimary">Current momentum</h3>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <motion.div key={stat.label} variants={cardVariant} className="rounded-md border border-white/10 bg-navy-primary/62 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div className="text-4xl font-extrabold text-accent sm:text-5xl">
                      <Counter value={stat.value} suffix={stat.suffix} start={isInView} />
                    </div>
                    <span className="grid h-11 w-11 place-items-center rounded-md border border-accent/20 bg-accent/10 text-accent">
                      <Icon aria-hidden="true" />
                    </span>
                  </div>
                  <p className="mt-3 text-xs font-extrabold uppercase tracking-[0.2em] text-textSecondary">{stat.label}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
