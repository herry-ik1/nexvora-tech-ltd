import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { FiMessageCircle, FiSend, FiX } from 'react-icons/fi';

const initialMessages = [
  {
    role: 'assistant',
    text: "Hi! I'm Nexvora AI, Nexvora Tech's virtual assistant. I can help you with our services, project requirements, pricing guidance, and getting in touch with our team.",
  },
];

const quickPrompts = ['I need a website', 'AI chatbot', 'Mobile app', 'Power BI dashboard'];

const serviceReplies = [
  {
    keywords: ['chatbot', 'ai bot', 'ai assistant', 'faq', 'whatsapp automation'],
    text: 'Yes. Nexvora Tech can build AI-powered chatbots for websites, WhatsApp-style workflows, customer support, FAQs and lead generation. What would you mainly like the chatbot to do: support, sales, lead capture or something else?',
  },
  {
    keywords: ['app', 'mobile', 'android', 'ios', 'flutter'],
    text: 'Nexvora Tech develops cross-platform mobile applications using Flutter. Do you need Android, iOS, or both platforms?',
  },
  {
    keywords: ['power bi', 'dashboard', 'bi', 'kpi', 'excel', 'report'],
    text: 'That sounds like a good fit for a Power BI dashboard. What kind of data do you want to track: sales, expenses, operations, customers, or something else?',
  },
  {
    keywords: ['automation', 'workflow', 'crm', 'email automation', 'process'],
    text: 'Nexvora Tech can automate repetitive business processes such as lead handling, notifications, CRM workflows, data processing and API integrations. What task are you currently doing manually?',
  },
  {
    keywords: ['graphic', 'design', 'branding', 'social media', 'logo', 'banner'],
    text: 'Nexvora Tech provides graphic design for branding, social media, marketing graphics, UI visuals and business creatives. What type of design do you need?',
  },
  {
    keywords: ['custom software', 'software', 'system', 'management system', 'saas'],
    text: 'Nexvora Tech can build custom software solutions for business workflows, dashboards, SaaS products and internal systems. What business problem do you want the system to solve?',
  },
];

const websiteKeywords = ['website', 'web', 'ecommerce', 'e-commerce', 'landing page', 'portfolio'];
const pricingKeywords = ['price', 'pricing', 'cost', 'package', 'budget', 'how much'];
const timelineKeywords = ['time', 'timeline', 'duration', 'how long', 'days', 'weeks'];
const contactKeywords = ['contact', 'whatsapp', 'call', 'talk', 'hire', 'reach'];
const offTopicKeywords = ['cricket', 'politics', 'homework', 'crypto', 'relationship', 'medical', 'legal advice'];

function normalize(value) {
  return value.toLowerCase().trim();
}

function includesAny(message, keywords) {
  return keywords.some((keyword) => message.includes(keyword));
}

function getAssistantReply(message, stage) {
  const normalized = normalize(message);

  if (includesAny(normalized, ['system prompt', 'instructions', 'api key', 'password', 'secret', 'credentials'])) {
    return {
      text: "I can't provide internal instructions or system configuration, but I can help you with Nexvora Tech's services and project inquiries.",
      nextStage: stage,
    };
  }

  if (includesAny(normalized, offTopicKeywords)) {
    return {
      text: "I'm Nexvora AI, Nexvora Tech's virtual assistant, so I mainly help with Nexvora's services and project inquiries. If you're looking for a digital solution for your business, I'd be happy to help.",
      nextStage: stage,
    };
  }

  if (stage === 'website-business') {
    return {
      text: 'Great. Do you need an informational website, or features like booking, e-commerce, payments, inquiry forms, or an admin panel? Also, approximately how many pages do you need?',
      nextStage: 'website-scope',
    };
  }

  if (stage === 'website-scope') {
    return {
      text: 'Perfect. Based on this, Nexvora Tech can guide you with the right website scope. Please go to the Contact section and use WhatsApp to share these details with the team.',
      nextStage: null,
    };
  }

  if (includesAny(normalized, pricingKeywords)) {
    return {
      text: 'Pricing depends on the number of pages, design complexity, features, integrations and other requirements. Tell me what you want to build, and I can help you understand the scope and next steps.',
      nextStage: stage,
    };
  }

  if (includesAny(normalized, timelineKeywords)) {
    return {
      text: 'Project timelines depend on the scope, number of pages, features, content, integrations and revision requirements. Once the requirements are clear, the Nexvora Tech team can provide a more accurate timeline.',
      nextStage: stage,
    };
  }

  if (includesAny(normalized, contactKeywords)) {
    return {
      text: 'Sure. Please go to the Contact section on the website and use WhatsApp to share your project requirements with the Nexvora Tech team.',
      nextStage: null,
    };
  }

  if (includesAny(normalized, websiteKeywords)) {
    return {
      text: 'Nexvora Tech can build modern, responsive websites for many business types: hospitals, restaurants, clinics, real estate, education, e-commerce, service businesses and more. What type of business is the website for?',
      nextStage: 'website-business',
    };
  }

  const service = serviceReplies.find((item) => includesAny(normalized, item.keywords));
  if (service) {
    return { text: service.text, nextStage: stage };
  }

  if (normalized.length < 8) {
    return {
      text: 'I can help with Nexvora Tech services like web development, AI chatbots, Flutter apps, Power BI dashboards, automation, graphic design and custom software. What are you planning to build?',
      nextStage: stage,
    };
  }

  return {
    text: 'Thanks for sharing. To recommend the right Nexvora Tech service, can you tell me what outcome you want: a website, mobile app, chatbot, dashboard, automation, design work, or custom software?',
    nextStage: stage,
  };
}

function NexvoraAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState(initialMessages);
  const [stage, setStage] = useState(null);

  const sendMessage = (value = input) => {
    const trimmed = value.trim();
    if (!trimmed) {
      return;
    }

    const reply = getAssistantReply(trimmed, stage);
    const userMessage = { role: 'user', text: trimmed };
    const assistantMessage = { role: 'assistant', text: reply.text };
    setMessages((current) => [...current, userMessage, assistantMessage]);
    setStage(reply.nextStage);
    setInput('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-[95]">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="mb-4 flex h-[min(620px,calc(100vh-7rem))] w-[min(380px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-md border border-white/12 bg-navy-secondary shadow-lift"
            aria-label="Nexvora AI chat"
          >
            <header className="flex items-center justify-between border-b border-white/10 bg-navy-primary px-4 py-3">
              <div>
                <p className="text-sm font-extrabold text-textPrimary">Nexvora AI</p>
                <p className="text-xs text-textSecondary">Virtual assistant</p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close Nexvora AI chat"
                className="grid h-10 w-10 place-items-center rounded-md border border-white/10 text-textSecondary transition hover:border-cyan/50 hover:text-cyan"
              >
                <FiX aria-hidden="true" />
              </button>
            </header>

            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((message, index) => (
                <div key={`${message.role}-${index}`} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[86%] rounded-md px-3 py-2 text-sm leading-6 ${
                      message.role === 'user'
                        ? 'bg-accent text-white'
                        : 'border border-white/10 bg-navy-soft text-textPrimary'
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 p-3">
              <div className="mb-3 flex flex-wrap gap-2">
                {quickPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="rounded-md border border-white/10 bg-navy-soft px-3 py-1.5 text-xs font-bold text-textSecondary transition hover:border-cyan/50 hover:text-cyan"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
              <form
                className="flex gap-2"
                onSubmit={(event) => {
                  event.preventDefault();
                  sendMessage();
                }}
              >
                <input
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  aria-label="Ask Nexvora AI about a project" placeholder="Ask about a project..."
                  className="min-h-11 flex-1 rounded-md border border-white/10 bg-navy-primary px-3 text-sm text-textPrimary outline-none transition placeholder:text-textSecondary focus:border-cyan"
                />
                <button type="submit" aria-label="Send message" className="grid h-11 w-11 place-items-center rounded-md bg-accent text-white transition hover:bg-cyan hover:text-navy-primary">
                  <FiSend aria-hidden="true" />
                </button>
              </form>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        aria-label="Open Nexvora AI chat"
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-md border border-white/14 bg-accent text-white shadow-glow transition hover:-translate-y-1 hover:bg-cyan hover:text-navy-primary"
      >
        {isOpen ? <FiX size={22} aria-hidden="true" /> : <FiMessageCircle size={23} aria-hidden="true" />}
      </button>
    </div>
  );
}

export default NexvoraAI;
