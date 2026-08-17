import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { FiBarChart2, FiCheckCircle, FiCloud, FiCpu, FiLayers, FiMessageCircle, FiPlayCircle, FiZap } from 'react-icons/fi';
import { cardVariant, fadeUp, staggerContainer } from '../animations/variants';

function useTyping(words) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);
  const activeWord = words[wordIndex % words.length];

  useEffect(() => {
    const speed = deleting ? 38 : 72;
    const pause = text === activeWord && !deleting ? 1150 : speed;
    const timer = setTimeout(() => {
      if (!deleting && text === activeWord) {
        setDeleting(true);
        return;
      }
      if (deleting && text === '') {
        setDeleting(false);
        setWordIndex((current) => current + 1);
        return;
      }
      setText((current) =>
        deleting ? activeWord.slice(0, current.length - 1) : activeWord.slice(0, current.length + 1),
      );
    }, pause);

    return () => clearTimeout(timer);
  }, [activeWord, deleting, text]);

  return text;
}

const whatsappLink = 'https://wa.me/923702063488';
const capabilityRows = [
  { icon: FiCpu, title: 'AI chatbot flow', value: 'Lead capture ready' },
  { icon: FiBarChart2, title: 'Power BI layer', value: 'KPI storyboards' },
  { icon: FiCloud, title: 'Cloud launch', value: 'Vercel and Netlify' },
  { icon: FiLayers, title: 'Design system', value: 'Brand-ready visuals' },
];
const stats = [
  { value: '6+', label: 'Pilot builds' },
  { value: '1', label: 'Startup partner' },
  { value: '24h', label: 'Discovery response' },
];

function scrollToSection(sectionId) {
  document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function Hero() {
  const words = useMemo(() => ['web platforms', 'mobile apps', 'AI chatbots', 'Power BI dashboards', 'brand visuals'], []);
  const typedText = useTyping(words);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden bg-navy-primary pt-24">
      <div className="absolute inset-0 surface-line opacity-70" aria-hidden="true" />
      <div className="absolute inset-0 noise-overlay" aria-hidden="true" />
      <motion.div
        aria-hidden="true"
        animate={shouldReduceMotion ? undefined : { x: [0, 18, 0], y: [0, -12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-0 top-24 hidden h-[520px] w-[44vw] border-l border-cyan/15 bg-[linear-gradient(135deg,rgba(83,58,253,0.28),rgba(0,212,255,0.13)_46%,transparent)] lg:block"
      />

      <div className="section-shell relative z-10 grid items-center gap-12 py-16 lg:grid-cols-[1.03fr_0.97fr]">
        <motion.div variants={fadeUp} initial="hidden" animate="visible" className="max-w-4xl">
          <div className="mb-6 inline-flex items-center gap-3 rounded-md border border-white/12 bg-white/[0.06] px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-textSecondary shadow-card backdrop-blur-xl">
            <span className="h-2 w-2 rounded-full bg-cyan shadow-glow" />
            Premium digital product studio
          </div>
          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-normal sm:text-6xl lg:text-7xl">
            <span className="premium-title">Launch-ready digital systems</span>{' '}
            <span className="text-textPrimary">for ambitious startups.</span>
          </h1>
          <div className="mt-6 min-h-10 text-xl font-extrabold text-cyan sm:text-3xl">
            We build {typedText}
            <motion.span animate={{ opacity: [1, 0, 1] }} transition={{ duration: 0.9, repeat: Infinity }} className="ml-1 inline-block text-accent">
              |
            </motion.span>
          </div>
          <p className="mt-6 max-w-2xl text-base leading-8 text-textSecondary sm:text-lg">
            Nexvora Tech LTD turns ideas into fast, secure, and visually sharp products: React websites, mobile app experiences, AI chatbot automations, Power BI dashboards, cloud deployments, and graphic design systems.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <button type="button" onClick={() => scrollToSection('services')} className="accent-button">
              Explore Services <FiPlayCircle aria-hidden="true" />
            </button>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="ghost-button">
              Start on WhatsApp <FiMessageCircle aria-hidden="true" />
            </a>
          </div>

          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="mt-10 grid max-w-2xl gap-3 sm:grid-cols-3">
            {stats.map((item) => (
              <motion.div key={item.label} variants={cardVariant} className="premium-panel rounded-md p-4">
                <p className="font-display text-2xl font-bold text-textPrimary">{item.value}</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-textSecondary">{item.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 38 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.24 }} className="relative">
          <div className="premium-panel rounded-md p-4 sm:p-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan">Nexvora launch room</p>
                <p className="mt-1 text-sm text-textSecondary">Strategy, design, automation, deploy</p>
              </div>
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-rose" />
                <span className="h-2.5 w-2.5 rounded-full bg-gold" />
                <span className="h-2.5 w-2.5 rounded-full bg-cyan" />
              </div>
            </div>

            <div className="grid gap-4 py-5 sm:grid-cols-2">
              {capabilityRows.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    animate={shouldReduceMotion ? undefined : { y: [0, index % 2 ? 8 : -8, 0] }}
                    transition={{ duration: 5 + index, repeat: Infinity, ease: 'easeInOut' }}
                    className="rounded-md border border-white/10 bg-navy-primary/72 p-4 shadow-card"
                  >
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-md border border-cyan/25 bg-cyan/10 text-cyan">
                        <Icon aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-textPrimary">{item.title}</h3>
                        <p className="mt-1 text-xs text-textSecondary">{item.value}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="rounded-md border border-accent/25 bg-accent/10 p-4">
              <div className="flex items-start gap-3">
                <FiZap className="mt-1 shrink-0 text-cyan" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-textPrimary">Production stack</p>
                  <p className="mt-2 text-sm leading-6 text-textSecondary">React, Tailwind CSS, Framer Motion, clean deployment config, security headers, and responsive UX.</p>
                </div>
              </div>
            </div>

            <div className="mt-5 grid gap-3">
              {['Discovery call booked', 'Prototype approved', 'Launch checklist ready'].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm font-semibold text-textPrimary">
                  <FiCheckCircle className="text-cyan" aria-hidden="true" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;

