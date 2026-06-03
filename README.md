# Kashifa Shah Portfolio

Professional backend-developer portfolio for Kashifa Shah, built with Next.js, Tailwind CSS, Framer Motion, responsive design, dark/light mode, command palette, project filtering, scroll animations, project case studies, a hire-me CTA, a downloadable ATS-friendly resume PDF, and a small resume-aware chatbot.

## Tech Stack

- Next.js
- React.js
- Tailwind CSS
- Framer Motion
- Lucide React

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Folder Structure

```text
app/
  api/contact/route.ts              # Contact form email API using Resend
  Kashifa_Shah_Resume.pdf/route.ts  # Optional generated resume PDF fallback
  globals.css                       # Tailwind and global styling
  layout.tsx                        # SEO metadata and fonts
  page.tsx                          # Portfolio UI and interactions
lib/
  portfolio-data.ts                 # Profile, skills, projects, experience, links
public/
  # Static assets can be added here
```

## Environment Variables

Create `.env.local` for local email testing:

```bash
RESEND_API_KEY=your_resend_api_key
CONTACT_TO_EMAIL=kashifa.shah24@gmail.com
CONTACT_FROM_EMAIL=Kashifa Shah Portfolio <onboarding@resend.dev>
```

For production, add the same variables in Vercel under Project Settings > Environment Variables.

## Email Service Setup

1. Create a Resend account at `https://resend.com`.
2. Generate an API key.
3. For quick testing, keep `CONTACT_FROM_EMAIL` as `Kashifa Shah Portfolio <onboarding@resend.dev>`.
4. For production, verify your own domain in Resend and change `CONTACT_FROM_EMAIL` to an address on that domain.
5. The form sends email to `kashifa.shah24@gmail.com` with this subject format:

```text
New Portfolio Contact - [User Subject]
```

The API includes required-field validation, email validation, length limits, a honeypot spam field, a minimum submit-time check, loading state, success messaging, and error handling.

## Build

```bash
npm run build
npm run start
```

## Deploy To Vercel

1. Push this folder to GitHub.
2. Open [Vercel](https://vercel.com/new).
3. Import the GitHub repository.
4. Keep the defaults:
   - Framework Preset: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`
5. Deploy.

## Resume Download

The resume buttons use the Google Docs direct PDF export URL from `profile.resumePdf` in `lib/portfolio-data.ts`. Keep the Google Doc shared publicly or with link access so visitors can download it.
# Portfolio
