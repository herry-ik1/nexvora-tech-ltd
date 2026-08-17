import { useRef, useState } from 'react';
import { FiArrowRight, FiMail } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const whatsappNumber = '923702063488';
const whatsappLink = `https://wa.me/${whatsappNumber}`;
const initialForm = { name: '', email: '', message: '' };

const links = [
  { label: 'Home', sectionId: 'home' },
  { label: 'Services', sectionId: 'services' },
  { label: 'Process', sectionId: 'process' },
  { label: 'About', sectionId: 'about' },
];

function scrollToSection(sectionId) {
  document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function validateForm(form) {
  const nextErrors = {};
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (!form.name.trim()) {
    nextErrors.name = 'Name is required.';
  }

  if (!form.email.trim()) {
    nextErrors.email = 'Email is required.';
  } else if (!emailPattern.test(form.email.trim())) {
    nextErrors.email = 'Enter a valid email address.';
  }

  if (!form.message.trim()) {
    nextErrors.message = 'Project details are required.';
  }

  return nextErrors;
}

function Footer() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState('');
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: '' }));
    setStatus('');
  };

  const focusFirstError = (nextErrors) => {
    const fieldRefs = { name: nameRef, email: emailRef, message: messageRef };
    const firstInvalidField = Object.keys(nextErrors)[0];
    fieldRefs[firstInvalidField]?.current?.focus();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const nextErrors = validateForm(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      setStatus('Please fix the highlighted fields.');
      return;
    }

    setIsSubmitting(true);
    setStatus('Sending message...');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        }),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        const serverErrors = result.errors || {};
        setErrors(serverErrors);
        if (Object.keys(serverErrors).length > 0) {
          focusFirstError(serverErrors);
        }
        setStatus(result.message || 'Message could not be sent. Please try again.');
        return;
      }

      setForm(initialForm);
      setErrors({});
      setStatus(result.message || 'Your message has been sent to Nexvora.');
    } catch {
      setStatus('Message could not be sent. Please try WhatsApp or try again later.');
    } finally {
      window.setTimeout(() => {
        setIsSubmitting(false);
      }, 1200);
    }
  };

  return (
    <footer id="contact" className="border-t border-white/10 bg-navy-secondary/90 py-14">
      <div className="section-shell">
        <div className="mb-14 grid gap-8 rounded-md border border-white/12 bg-[linear-gradient(135deg,rgba(83,58,253,0.26),rgba(0,212,255,0.1),rgba(255,255,255,0.055))] p-5 sm:p-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="eyebrow">Ready when you are</p>
            <h2 className="mt-3 font-display text-2xl font-bold text-textPrimary sm:text-4xl">Build your next digital product with Nexvora.</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-textSecondary">
              Websites, apps, AI chatbots, graphic design, Power BI dashboards, and cloud launch support from one modern digital product studio.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="accent-button w-full sm:w-auto" aria-label="Contact Nexvora team on WhatsApp">
                <FaWhatsapp aria-hidden="true" /> WhatsApp
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="rounded-md border border-white/10 bg-navy-primary/70 p-4 shadow-card sm:p-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-bold text-textPrimary">
                Name
                <input
                  ref={nameRef}
                  type="text"
                  value={form.name}
                  onChange={(event) => updateField('name', event.target.value)}
                  className={`min-h-12 rounded-md border bg-white/[0.055] px-4 text-sm text-textPrimary outline-none transition placeholder:text-textSecondary/70 focus:border-cyan ${errors.name ? 'border-rose' : 'border-white/12'}`}
                  placeholder="Your name"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                />
                {errors.name && <span id="contact-name-error" role="alert" className="text-xs font-semibold text-rose">{errors.name}</span>}
              </label>

              <label className="grid gap-2 text-sm font-bold text-textPrimary">
                Email
                <input
                  ref={emailRef}
                  type="email"
                  value={form.email}
                  onChange={(event) => updateField('email', event.target.value)}
                  className={`min-h-12 rounded-md border bg-white/[0.055] px-4 text-sm text-textPrimary outline-none transition placeholder:text-textSecondary/70 focus:border-cyan ${errors.email ? 'border-rose' : 'border-white/12'}`}
                  placeholder="you@example.com"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                />
                {errors.email && <span id="contact-email-error" role="alert" className="text-xs font-semibold text-rose">{errors.email}</span>}
              </label>
            </div>

            <label className="mt-4 grid gap-2 text-sm font-bold text-textPrimary">
              Project details
              <textarea
                ref={messageRef}
                value={form.message}
                onChange={(event) => updateField('message', event.target.value)}
                className={`min-h-32 resize-y rounded-md border bg-white/[0.055] px-4 py-3 text-sm leading-6 text-textPrimary outline-none transition placeholder:text-textSecondary/70 focus:border-cyan ${errors.message ? 'border-rose' : 'border-white/12'}`}
                placeholder="Tell us what you want to build"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
              />
              {errors.message && <span id="contact-message-error" role="alert" className="text-xs font-semibold text-rose">{errors.message}</span>}
            </label>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button type="submit" disabled={isSubmitting} className="accent-button w-full disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto">
                {isSubmitting ? 'Sending...' : 'Send Email'} <FiArrowRight aria-hidden="true" />
              </button>
              {status && (
                <p className="text-xs font-semibold leading-6 text-textSecondary" aria-live="polite">
                  {status}
                </p>
              )}
            </div>
          </form>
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
              A modern IT company delivering web development, app development, AI chatbot systems, cloud solutions, graphic designing, and Power BI dashboards.
            </p>
            <div className="mt-5 grid gap-3">
              <span className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-accent">
                <FiMail aria-hidden="true" /> Email via form
              </span>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-accent transition hover:text-textPrimary">
                <FaWhatsapp aria-hidden="true" /> WhatsApp
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-textPrimary">Links</h3>
            <div className="mt-5 grid gap-3">
              {links.map((link) => (
                <button key={link.label} type="button" onClick={() => scrollToSection(link.sectionId)} className="min-h-11 text-left text-sm font-semibold text-textSecondary transition hover:text-accent">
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
