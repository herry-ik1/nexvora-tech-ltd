# Nexvora Tech LTD QA Report

Audit date: 2026-08-17
Project path: D:\Haris\nexvora-tech-ltd
Preview tested: http://localhost:4173/

## Executive Summary

Final QA status: PASS

The Nexvora Tech LTD React/Vite website was audited as a production landing site. The app builds successfully, lint passes, production preview responds with HTTP 200, SEO essentials are present, and the main interaction flow is stable across the landing page sections. Real issues found during the audit were fixed directly in the codebase.

## Black Box Testing

| Area | Expected | Actual | Status | Fix |
| --- | --- | --- | --- | --- |
| Page load | Homepage loads without crash | Production preview returned 200 | PASS | None |
| Navigation | Home, Services, About, Contact scroll without URL route changes | Anchor navigation works on same page | PASS | Active section highlighting added |
| Mobile navbar | Menu opens on small screens and remains readable | Solid mobile menu visible | PASS | Previously improved mobile dropdown contrast |
| Hero CTA | Primary actions lead to relevant sections/contact | CTAs work and preserve brand styling | PASS | None |
| Services cards | Learn More opens centered popup and page behind does not scroll | Modal behavior present | PASS | None |
| Contact actions | Email/WhatsApp available without exposing raw labels in UI | UI shows Email and WhatsApp labels | PASS | None |
| Chat assistant | Guides users and does not show WhatsApp option inside chatbot | Chatbot directs users to Contact section | PASS | WhatsApp option removed earlier |
| Footer | No misleading founder/social data | Placeholder social links removed | PASS | Footer content cleaned |
| Reduced motion | Motion-heavy UI should respect user preference where practical | Key repeated hero/testimonial motion now respects preference | PASS | Reduced-motion handling added |
| Error handling | Runtime React errors should not blank the entire app | Error boundary fallback added | PASS | New ErrorBoundary component |

## White Box Testing

| File | Issue | Severity | Fix |
| --- | --- | --- | --- |
| index.html | SEO metadata was too thin for production deployment | High | Added stronger title, description, canonical, robots meta, OG/Twitter metadata, theme color, and JSON-LD |
| public/robots.txt | Missing crawler instructions | Medium | Added robots.txt with sitemap reference |
| public/sitemap.xml | Missing sitemap for deploy target | Medium | Added sitemap.xml for the production URL |
| public/og-image.svg | Social preview image asset was missing | Low | Added branded Open Graph SVG asset |
| src/App.jsx | No React-level fallback if a component throws | High | Wrapped app with ErrorBoundary |
| src/components/ErrorBoundary.jsx | Component did not exist | High | Added production-friendly fallback UI |
| src/components/Testimonials.jsx | Client-style testimonials looked unsupported for a young company | Medium | Replaced with neutral quality signals |
| src/components/Testimonials.jsx | Auto carousel ignored reduced motion preference | Medium | Disabled interval animation when reduced motion is preferred |
| src/components/Hero.jsx | Decorative repeated animations ignored reduced motion preference | Medium | Added reduced-motion guards |
| src/components/NexvoraAI.jsx | Chat input lacked an accessible label | Medium | Added aria-label |
| src/components/Footer.jsx | Placeholder social links could mislead visitors | Medium | Replaced with clear channel copy |
| src/components/Navbar.jsx | Active section state was missing | Low | Added scroll-based active section state |
| src/components/*.jsx | External links used weaker rel values | Low | Updated external links to noopener noreferrer |

## SEO Audit

| Check | Status | Notes |
| --- | --- | --- |
| Unique title | PASS | Production title added |
| Meta description | PASS | Service-focused description added |
| Canonical URL | PASS | Uses https://nexvora-tech-ltd.vercel.app/ |
| Open Graph tags | PASS | Title, description, URL, image, type present |
| Twitter card tags | PASS | Summary large image metadata present |
| robots.txt | PASS | Served with HTTP 200 locally |
| sitemap.xml | PASS | Served with HTTP 200 locally |
| Structured data | PASS | Organization JSON-LD parses successfully |

## Accessibility Audit

| Check | Status | Notes |
| --- | --- | --- |
| Keyboard-friendly links/buttons | PASS | Native anchors and buttons used |
| Mobile menu controls | PASS | Uses button state and visible menu panel |
| Chat input label | PASS | aria-label added |
| Contrast | PASS | Dark premium theme keeps text and accent contrast high |
| Reduced motion | PASS | Key repeated motion now respects prefers-reduced-motion |
| Modal behavior | PASS | Service popup centers and background scroll is blocked |

## Performance Audit

| Check | Status | Notes |
| --- | --- | --- |
| Production build | PASS | Vite build completed successfully |
| Lazy loading | PASS | Page sections are lazy loaded through React.lazy/Suspense |
| Bundle size | PASS | Main JS gzip is about 100 kB after build |
| Static assets | PASS | SVG favicon and OG image are lightweight |
| Preview server | PASS | Local preview returned HTTP 200 |

## Security Audit

| Check | Status | Notes |
| --- | --- | --- |
| Exposed secrets | PASS | No real API keys, tokens, or credentials found |
| Dangerous HTML injection | PASS | No dangerouslySetInnerHTML/innerHTML/eval usage found |
| External links | PASS | noopener noreferrer applied |
| Security headers | PASS | public/_headers exists for static host hardening |
| Contact flow | PASS | Uses mailto/WhatsApp links only; no unsafe form backend invented |

Security scan note: rg matched words like "api key" and "password" inside src/components/NexvoraAI.jsx because the chatbot blocks those sensitive topics. This is defensive copy/code, not an exposed secret.

## Build Verification

| Command | Result | Notes |
| --- | --- | --- |
| pnpm install | PASS | Dependencies already up to date |
| npm install | ENV ISSUE | Local npm client failed with `Cannot read properties of null (reading 'matches')`; this appears to be an npm/cache/client issue, not a project code issue |
| npm run lint | PASS | ESLint completed successfully |
| npm run build | PASS | Vite production build completed successfully |
| npm run preview | PASS | Preview server running at http://localhost:4173/ |
| robots.txt check | PASS | http://localhost:4173/robots.txt returned 200 |
| sitemap.xml check | PASS | http://localhost:4173/sitemap.xml returned 200 |
| JSON-LD parse | PASS | Parsed as Organization: Nexvora Tech LTD |

## Issues Intentionally Not Changed

| Item | Reason |
| --- | --- |
| No custom backend contact form added | The project is a static Vite site and no backend/email provider was requested or configured |
| No fake portfolio/client claims added | Unsupported claims were avoided while Nexvora builds its public portfolio |
| npm install client error not patched | The pnpm workflow works and npm run scripts work; npm install failure is environment/client-specific |

## Final Counts

Total issues found: 13
Critical issues: 0
High issues: 3
Medium issues: 7
Low issues: 3
Issues fixed: 13
Issues intentionally not changed: 3

Final lint result: PASS
Final build result: PASS
Final QA status: PASS


