import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const whatsappLink = 'https://wa.me/923702063488';

const navLinks = [
  { label: 'Home', sectionId: 'home' },
  { label: 'Services', sectionId: 'services' },
  { label: 'Process', sectionId: 'process' },
  { label: 'About', sectionId: 'about' },
  { label: 'Contact', sectionId: 'contact' },
];

function scrollToSection(sectionId) {
  document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { scrollY } = useScroll();
  const boxShadow = useTransform(
    scrollY,
    [0, 140],
    ['0 18px 45px rgba(1, 8, 15, 0)', '0 18px 45px rgba(1, 8, 15, 0.52)'],
  );

  useEffect(() => scrollY.on('change', (latest) => setScrolled(latest > 18)), [scrollY]);

  useEffect(() => {
    const updateActiveSection = () => {
      const current = navLinks
        .map((link) => ({ id: link.sectionId, element: document.getElementById(link.sectionId) }))
        .filter((item) => item.element)
        .reduce((active, item) => (item.element.getBoundingClientRect().top <= 120 ? item.id : active), 'home');

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const closeOnResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };

    window.addEventListener('resize', closeOnResize);
    return () => window.removeEventListener('resize', closeOnResize);
  }, [isOpen]);

  const handleNavClick = (sectionId) => {
    scrollToSection(sectionId);
    setIsOpen(false);
  };

  return (
    <motion.header
      style={{ boxShadow }}
      className={`fixed left-0 top-0 z-[80] w-full transition duration-300 ${
        scrolled ? 'border-b border-white/10 bg-navy-primary/94 backdrop-blur-xl' : 'bg-navy-primary/40 backdrop-blur-md'
      }`}
    >
      <nav className="section-shell flex h-20 items-center justify-between">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="group flex min-w-0 items-center gap-3 text-left"
          aria-label="Nexvora Tech home"
        >
          <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-md border border-accent/60 bg-accent/10 font-display text-lg font-bold text-accent shadow-glow">
            <span className="absolute inset-1 rounded-sm border border-white/10" />
            N
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-lg font-bold text-textPrimary">Nexvora Tech</span>
            <span className="block truncate text-[11px] font-bold uppercase tracking-[0.2em] text-textSecondary">LTD Company</span>
          </span>
        </button>

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => handleNavClick(link.sectionId)}
              className={`group relative text-sm font-bold transition hover:text-accent ${activeSection === link.sectionId ? 'text-cyan' : 'text-textSecondary'}`}
            >
              {link.label}
              <span className={`absolute -bottom-2 left-0 h-px w-full origin-left bg-accent transition-transform duration-300 group-hover:scale-x-100 ${activeSection === link.sectionId ? 'scale-x-100' : 'scale-x-0'}`} />
            </button>
          ))}
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="accent-button px-4 py-2">
            WhatsApp <FaWhatsapp aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen((current) => !current)}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-accent/45 bg-navy-soft text-accent transition hover:bg-accent/10 lg:hidden"
        >
          {isOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close mobile navigation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-x-0 bottom-0 top-20 z-[79] bg-navy-deep/90 lg:hidden"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              className="fixed inset-x-4 top-24 z-[90] max-h-[calc(100vh-7rem)] overflow-y-auto rounded-md border border-white/12 bg-navy-secondary p-3 shadow-lift lg:hidden"
            >
              <div className="grid gap-3">
                {navLinks.map((link) => (
                  <button
                    key={link.label}
                    type="button"
                    onClick={() => handleNavClick(link.sectionId)}
                    className={`flex min-h-12 w-full items-center justify-between rounded-md border px-4 text-left text-base font-bold transition hover:border-cyan/45 hover:bg-navy-primary hover:text-cyan ${activeSection === link.sectionId ? 'border-cyan/45 bg-navy-primary text-cyan' : 'border-white/10 bg-navy-soft text-textPrimary'}`}
                  >
                    <span>{link.label}</span>
                    <FiArrowUpRight className="text-cyan" aria-hidden="true" />
                  </button>
                ))}
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)} className="accent-button w-full">
                  WhatsApp <FaWhatsapp aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export default Navbar;


