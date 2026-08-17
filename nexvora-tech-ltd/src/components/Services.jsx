import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import {
  FiArrowRight,
  FiBarChart2,
  FiCheckCircle,
  FiCloud,
  FiCode,
  FiCpu,
  FiPenTool,
  FiSmartphone,
  FiX,
} from 'react-icons/fi';
import { cardVariant, fadeUp, staggerContainer } from '../animations/variants';

function scrollToSection(sectionId) {
  document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

const services = [
  {
    icon: FiCode,
    title: 'Web Development',
    label: 'Frontend systems',
    description: 'Conversion-focused websites, React apps, dashboards, and polished web experiences built for speed and trust.',
    tools: ['React', 'Vite', 'Tailwind', 'Framer Motion', 'SEO'],
    details: [
      'Responsive company websites, landing pages, portfolios, admin panels, and custom business apps.',
      'React component architecture, animation systems, form flows, API-ready sections, and deployment support.',
      'Performance-minded builds with clean code, SEO basics, accessibility states, and production configuration.',
    ],
  },
  {
    icon: FiSmartphone,
    title: 'App Development',
    label: 'Mobile experiences',
    description: 'App screens, product flows, prototypes, and mobile-first experiences with practical startup execution.',
    tools: ['UX flows', 'React Native planning', 'APIs', 'Auth', 'Responsive UI'],
    details: [
      'Mobile app planning, reusable screen systems, onboarding, dashboards, booking flows, and profile journeys.',
      'Authentication-ready architecture, notification planning, API integration, and scalable component structure.',
      'Prototype-to-launch support with performance, clear navigation, and refined mobile interaction design.',
    ],
  },
  {
    icon: FiCloud,
    title: 'Cloud Solutions',
    label: 'Deploy and scale',
    description: 'Cloud hosting, automation, API integrations, and secure deployment foundations for growing teams.',
    tools: ['Vercel', 'Netlify', 'Firebase', 'Supabase', 'APIs'],
    details: [
      'Hosting setup, deployment pipelines, environment management, domain guidance, and release workflows.',
      'API integrations, database planning, storage, backups, and secure production-ready configuration.',
      'Scalable foundations using Vercel, Netlify, Firebase, Supabase, or custom backend hosting where needed.',
    ],
  },
  {
    icon: FiCpu,
    title: 'AI Chatbot',
    label: 'Automation layer',
    description: 'AI chatbots for support, FAQs, lead capture, service guidance, and smarter customer conversations.',
    tools: ['Prompt flows', 'Knowledge base', 'Lead capture', 'Fallbacks', 'Web widgets'],
    details: [
      'Website chat widgets for FAQs, service guidance, customer support, and lead qualification.',
      'Business knowledge setup, prompt design, conversation flow planning, handoff logic, and fallback handling.',
      'Integration with websites, forms, WhatsApp-style contact flows, and admin-friendly content updates.',
    ],
  },
  {
    icon: FiPenTool,
    title: 'Graphic Designing',
    label: 'Visual identity',
    description: 'Brand visuals, social creatives, UI assets, banners, mockups, and credible startup presentation design.',
    tools: ['Logo concepts', 'Brand kits', 'Social posts', 'Banners', 'Mockups'],
    details: [
      'Logo concepts, color direction, typography, social media creatives, banners, and business graphics.',
      'Website visuals, app mockup assets, thumbnails, ad creatives, pitch visuals, and presentation material.',
      'Modern startup-friendly designs prepared for web, social media, slides, and marketing campaigns.',
    ],
  },
  {
    icon: FiBarChart2,
    title: 'Dashboard with Power BI',
    label: 'Business intelligence',
    description: 'Interactive Power BI dashboards that turn raw data into clear KPIs, reports, and decision-ready visuals.',
    tools: ['Power BI', 'Excel', 'KPIs', 'Data modeling', 'Reports'],
    details: [
      'Sales, finance, operations, customer, and performance dashboards with clean executive summary views.',
      'Data cleaning, modeling, DAX planning, charts, KPIs, filters, slicers, and report storytelling.',
      'Excel, CSV, Google Sheets, database, or API data sources connected into professional Power BI reports.',
    ],
  },
];

function Services() {
  const [activeService, setActiveService] = useState(null);
  const ActiveIcon = activeService?.icon;

  useEffect(() => {
    if (!activeService) {
      return undefined;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setActiveService(null);
      }
    };
    window.addEventListener('keydown', closeOnEscape);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [activeService]);

  return (
    <section id="services" className="relative bg-navy-primary py-24 sm:py-28">
      <div className="section-shell">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="grid gap-6 lg:grid-cols-[0.8fr_1fr] lg:items-end"
        >
          <div>
            <p className="eyebrow">What we build</p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-normal text-textPrimary sm:text-5xl">
              Six services. One launch-focused product mindset.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-8 text-textSecondary lg:justify-self-end">
            Nexvora combines engineering, automation, analytics, and visual design so a startup can look credible, move fast, and keep the codebase deployable.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.18 }}
          className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                variants={cardVariant}
                whileHover={{ y: -8, scale: 1.03 }}
                className="group flex min-h-[360px] flex-col rounded-md border border-white/10 bg-white/[0.055] backdrop-blur-xl p-6 shadow-card transition duration-300 hover:border-cyan/55 hover:shadow-glow"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="grid h-14 w-14 place-items-center rounded-md border border-accent/30 bg-accent/10 text-accent">
                    <Icon size={25} aria-hidden="true" />
                  </div>
                  <span className="font-display text-sm font-bold text-textSecondary">0{index + 1}</span>
                </div>
                <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.2em] text-cyan">{service.label}</p>
                <h3 className="mt-3 text-xl font-bold text-textPrimary">{service.title}</h3>
                <p className="mt-4 text-sm leading-7 text-textSecondary">{service.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {service.tools.slice(0, 3).map((tool) => (
                    <span key={tool} className="rounded-md border border-white/10 bg-white/[0.035] px-2.5 py-1 text-xs font-bold text-textSecondary">
                      {tool}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setActiveService(service)}
                  className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-extrabold text-accent transition group-hover:gap-3"
                >
                  Learn More <FiArrowRight aria-hidden="true" />
                </button>
              </motion.article>
            );
          })}
        </motion.div>
      </div>

      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center overflow-hidden bg-navy-primary/82 px-5 py-6 backdrop-blur-md sm:py-8"
            onClick={() => setActiveService(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="service-modal-title"
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 170, damping: 22 }}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-md border border-accent/30 bg-navy-secondary p-6 shadow-lift sm:max-h-[84vh] sm:p-8"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Close service details"
                onClick={() => setActiveService(null)}
                className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-md border border-accent/30 text-accent transition hover:bg-accent/10"
              >
                <FiX aria-hidden="true" />
              </button>

              <div className="grid h-14 w-14 place-items-center rounded-md border border-accent/30 bg-accent/10 text-accent">
                {ActiveIcon && <ActiveIcon size={26} aria-hidden="true" />}
              </div>
              <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.22em] text-accent">Service details</p>
              <h3 id="service-modal-title" className="mt-3 pr-12 font-display text-2xl font-bold text-textPrimary sm:text-4xl">
                {activeService.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-textSecondary sm:text-base">{activeService.description}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {activeService.tools.map((tool) => (
                  <span key={tool} className="rounded-md border border-accent/20 bg-accent/10 px-3 py-1.5 text-xs font-extrabold text-accent">
                    {tool}
                  </span>
                ))}
              </div>

              <div className="mt-7 grid gap-4">
                {activeService.details.map((item) => (
                  <div key={item} className="flex gap-3 rounded-md border border-white/10 bg-navy-primary/55 p-4">
                    <FiCheckCircle className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                    <p className="text-sm leading-7 text-textSecondary">{item}</p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveService(null);
                  window.requestAnimationFrame(() => scrollToSection('contact'));
                }}
                className="accent-button mt-7 w-full sm:w-auto"
              >
                Contact for {activeService.title} <FiArrowRight aria-hidden="true" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Services;
