# Nexvora Tech LTD

Modern animated React website for Nexvora Tech LTD, a founder-led IT company offering web development, app development, AI chatbots, graphic designing, Power BI dashboards, and cloud solutions.

## Tech Stack

- React + Vite
- Tailwind CSS
- Framer Motion
- React Icons

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Vercel Deployment

Upload/push this folder as the repository root. The repository root must contain `package.json` directly.

Vercel settings:

- Framework Preset: Vite
- Install Command: `npm install` or leave default
- Build Command: `npm run build`
- Output Directory: `dist`

Do not upload `node_modules` or `dist` to GitHub.
## Contact Email Setup

The contact form sends mail through the Vercel serverless function at `api/contact.js`.

Set these environment variables in Vercel before deploying:

```bash
SMTP_USER=nexvoratechltd@gmail.com
SMTP_PASS=your-gmail-app-password
CONTACT_TO_EMAIL=nexvoratechltd@gmail.com
```

Use a Gmail App Password for `SMTP_PASS`; do not put the password in frontend code.

