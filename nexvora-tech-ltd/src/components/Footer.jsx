import { FiMail, FiMessageCircle } from 'react-icons/fi';

const contactEmail = 'nexvoratechltd@gmail.com';
const whatsappNumber = '923702063488';
const whatsappLink = `https://wa.me/${whatsappNumber}`;

const links = [
  { label: 'Home', sectionId: 'home' },
  { label: 'Services', sectionId: 'services' },
  { label: 'Process', sectionId: 'process' },
  { label: 'About', sectionId: 'about' },
];

function scrollToSection(sectionId) {
  document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10 bg-navy-secondary/90 py-14">
      <div className="section-shell">
        <div className="mb-14 grid gap-6 rounded-md border border-white/12 bg-[linear-gradient(135deg,rgba(83,58,253,0.26),rgba(0,212,255,0.1),rgba(255,255,255,0.055))] p-6 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="eyebrow">Ready when you are</p>
            <h2 className="mt-3 font-display text-2xl font-bold text-textPrimary sm:text-4xl">Build your next digital product with Nexvora.</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-textSecondary">
              Websites, apps, AI chatbots, graphic design, Power BI dashboards, and cloud launch support in one modern startup studio.
            </p>
          </div>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="accent-button w-full md:w-auto">
            Contact Nexvora Team <FiMessageCircle aria-hidden="true" />
          </a>
        </div>

        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-md border border-accent/60 bg-accent/10 font-display text-lg font-bold text-accent shadow-glow">
                N
              </span>
              <span className="leading-tight">
                <span className="block font-display text-lg font-bold text-textPrimary">Nexvora Tech LTD</span>
                <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-textSecondary">Digital product studio</span>
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-7 text-textSecondary">
              A modern IT startup delivering web development, app development, AI chatbot systems, cloud solutions, graphic designing, and Power BI dashboards.
            </p>
            <div className="mt-5 grid gap-3">
              <a href={`mailto:${contactEmail}`} className="inline-flex items-center gap-2 text-sm font-bold text-accent transition hover:text-textPrimary">
                <FiMail aria-hidden="true" /> Email
              </a>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-accent transition hover:text-textPrimary">
                <FiMessageCircle aria-hidden="true" /> WhatsApp
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-textPrimary">Links</h3>
            <div className="mt-5 grid gap-3">
              {links.map((link) => (
                <button key={link.label} type="button" onClick={() => scrollToSection(link.sectionId)} className="text-left text-sm font-semibold text-textSecondary transition hover:text-accent">
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-textPrimary">Channels</h3>
            <p className="mt-5 text-sm leading-7 text-textSecondary">
              Official social profiles are not configured yet. Please use Email or WhatsApp from the Contact section.
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-7 text-sm text-textSecondary">
          © {new Date().getFullYear()} Nexvora Tech LTD. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
