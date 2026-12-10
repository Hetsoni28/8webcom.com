<div align="center">

<a href="https://8webcom.com/">
  <img src=".github/assets/header.svg" alt="8webcom.com — Web Development, Web Portals, Digital Marketing and CRM, Ahmedabad" width="100%" />
</a>

<br />

[![Live site](https://img.shields.io/badge/Live-8webcom.com-0799B3?style=for-the-badge&logo=googlechrome&logoColor=white)](https://8webcom.com/)
[![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Sanity](https://img.shields.io/badge/Sanity-CMS-F03E2F?style=for-the-badge&logo=sanity&logoColor=white)](https://www.sanity.io/)

[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-animations-0055FF?style=flat-square&logo=framer&logoColor=white)](https://motion.dev/)
[![Vercel](https://img.shields.io/badge/Hosted_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://vercel.com/)

**The website of 8webcom.com** — a web development, web portal, digital marketing and CRM company in Ahmedabad, India, serving 2000+ businesses since 2011.

[Live site](https://8webcom.com/) · [Services](https://8webcom.com/services/) · [Projects](https://8webcom.com/projects/) · [Contact](https://8webcom.com/contacts/)

</div>

<img src=".github/assets/divider.svg" width="100%" alt="" />

## ✨ Highlights

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>✏️ Everything editable in Sanity</h3>
      Every text, image, button, link and SEO field on every page is edited in Sanity Studio at <code>/studio</code>. Empty fields fall back to built-in defaults, so a missing value never breaks a page.
    </td>
    <td width="50%" valign="top">
      <h3>🔎 SEO, AEO &amp; GEO ready</h3>
      Per-page titles and descriptions, canonical URLs, Open Graph &amp; Twitter cards, JSON-LD (Organization, WebPage, Service, Breadcrumb), an image sitemap, <code>robots.txt</code> and <code>llms.txt</code>, all built from Sanity.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🎞️ Smooth, accessible motion</h3>
      Framer Motion reveals, parallax image collages and Lenis smooth scrolling. Every animation respects <code>prefers-reduced-motion</code>.
    </td>
    <td width="50%" valign="top">
      <h3>⚡ Fast by default</h3>
      Static pages refreshed every 60 seconds (or instantly by webhook), responsive <code>next/image</code> with each image kept in its own shape, and a full icon set for Google, browsers, iOS and Android.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>📬 Working forms</h3>
      Contact and Careers forms (with CV upload) send email through Google Workspace SMTP, protected by Google reCAPTCHA.
    </td>
    <td width="50%" valign="top">
      <h3>♿ Built for everyone</h3>
      Keyboard navigation, ARIA landmarks, visible focus rings, accessible dialogs and colour contrast that passes WCAG AA.
    </td>
  </tr>
</table>

<img src=".github/assets/divider.svg" width="100%" alt="" />

## 🔄 How it works

<img src=".github/assets/flow.svg" width="100%" alt="Editors change content in Sanity Studio, Next.js builds and refreshes the pages, visitors and Google get fast, SEO-ready pages." />

1. **Editors** change content in Sanity Studio (`/studio`).
2. **Next.js** fetches it and rebuilds the affected pages within ~60 seconds, or instantly when the Sanity webhook calls `/api/revalidate/`.
3. **Visitors and search engines** get static, SEO-ready pages, with the sitemap, structured data and `llms.txt` always in step with the content.

<img src=".github/assets/divider.svg" width="100%" alt="" />

## 🗺️ Pages

| Page | Path | What's on it |
|---|---|---|
| 🏠 Home | `/` | Hero slider, About, services, technologies, CRM, work showcase, reviews, FAQ |
| 👋 About | `/about-us/` | Story with image collage, CEO, vision & mission, company numbers |
| 🧰 Services | `/services/` | IT services intro and all services |
| 💻 Web Development | `/services/web-development/` | UX research, CMS themes, quick websites, content, photography |
| 🌐 Web Portal | `/services/web-portal/` | Consulting → research → design → architecture → development → PM |
| 📈 Digital Marketing | `/services/digital-marketing/` | SEO, social media, ad campaigns |
| 🤝 CRM Solutions | `/services/crm-solutions/` | Enterprise CRM, managed CRM, consulting, implementation, migration |
| 🗂️ Projects | `/projects/` | Portfolio and client reviews |
| 🚀 Careers | `/careers/` | Open positions and application form with CV upload |
| ✉️ Contact | `/contacts/` | Contact cards, form and map |
| 📜 Policies | `/privacy-policy/` · `/disclaimer-policy/` · `/refund-and-cancellation-policy/` | Legal pages |
| 🛠️ Studio | `/studio/` | Sanity Studio (content editing) |

<img src=".github/assets/divider.svg" width="100%" alt="" />

## 🧱 Tech stack

<div align="center">

| Layer | Technology |
|:--|:--|
| Framework | **Next.js 16.5** (App Router, Turbopack) · **React 19** |
| Language | **TypeScript 5** |
| Styling | **Tailwind CSS 4** |
| Motion | **Framer Motion** · **Lenis** smooth scroll |
| Content | **Sanity 6** (Studio embedded at `/studio`) · `next-sanity` |
| Images | `next/image` + **sharp** |
| Email | **Nodemailer** via Google Workspace SMTP |
| Spam protection | **Google reCAPTCHA v2** |
| Icons | **Lucide** |
| Hosting | **Vercel** |

</div>

<img src=".github/assets/divider.svg" width="100%" alt="" />

## 🚀 Getting started

**Requirements:** Node.js 20+ and npm.

```bash
# 1. Install
npm install

# 2. Environment variables
cp env.example .env.local      # then fill in the values (see below)

# 3. Run locally → http://localhost:3003
npm run dev

# 4. Production build
npm run build && npm start
```

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server on port **3003** |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run seed:sanity` | One-time import of the built-in content and images into an empty Sanity dataset (`--dry-run` to preview, `--force` to overwrite) |

<details>
<summary><b>🔐 Environment variables</b> (click to open)</summary>

<br />

Copy `env.example` to `.env.local` locally, or add these in your host's environment settings. **Never commit real values.**

| Variable | Needed for |
|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity project |
| `NEXT_PUBLIC_SANITY_DATASET` | Sanity dataset (e.g. `production`) |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Sanity API version date |
| `SANITY_REVALIDATE_SECRET` | Instant updates from the Sanity webhook |
| `SANITY_API_TOKEN` | `npm run seed:sanity` only (Editor token, local only) |
| `SMTP_USER` · `SMTP_PASS` | Form emails (Google *App Password*, not the login password) |
| `MAIL_TO` · `SMTP_HOST` · `SMTP_PORT` | Optional email settings |
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` · `RECAPTCHA_SECRET_KEY` | "I'm not a robot" on the Contact and Careers forms |

Full notes for each value are in [`env.example`](env.example).

</details>

<img src=".github/assets/divider.svg" width="100%" alt="" />

## ✏️ Editing content (Sanity Studio)

All text, images, buttons, links and SEO on every page are edited in **Sanity Studio** at `/studio`, with no code changes needed.

| In Studio | Controls |
|---|---|
| **Site Settings** | Header menu & button, footer text and links, phone / email / address / WhatsApp / map, social links, company numbers |
| **Homepage** | Hero H1 & trust numbers, all section headings, About block, FAQ, bottom contact band, SEO |
| **About Page** | Banner, story & images, CEO, vision / mission / quality, SEO |
| **Services Pages** | `/services` banner & intro, shared sections on every service page, SEO |
| **Services** | Each service: card, headline, intro, features, technologies, "More about this service", keywords, SEO |
| **Projects / Careers / Contact Page** | Each page's banner, texts, cards, form options and SEO |
| **Hero Slides, What We Offer, CRM Cards, Work Showcase, Projects, Testimonials, Client Logos** | Add / remove / reorder items (`Display order`) |
| **Policy Pages** | Disclaimer, Refund & Cancellation, Privacy |

- Changes appear on the live site within **~60 seconds**, or **instantly** with the webhook below.
- Empty fields fall back to the built-in default text, so a missing value never breaks a page.
- In text fields, a **blank line** starts a new paragraph.
- Homepage testimonials show only items with **Featured** ticked.

<details>
<summary><b>⚡ Instant updates (webhook)</b></summary>

<br />

1. Set `SANITY_REVALIDATE_SECRET` on the host (any long random string).
2. In [sanity.io/manage](https://www.sanity.io/manage) → API → Webhooks, create a webhook to `https://8webcom.com/api/revalidate/` (keep the trailing slash). Trigger on create / update / delete, with the same secret.

</details>

<img src=".github/assets/divider.svg" width="100%" alt="" />

## 🔎 SEO at a glance

| Feature | Where |
|---|---|
| Titles, descriptions, share images | Sanity → each page's **SEO** tab |
| Canonical URLs & trailing slashes | `next.config.ts` · `src/lib/seo.ts` |
| Structured data (JSON-LD) | `src/app/layout.tsx` · `src/lib/schemas.ts` |
| Sitemap with images & last-modified dates | `src/app/sitemap.ts` (built from Sanity) |
| `robots.txt` | `src/app/robots.ts` |
| `llms.txt` for AI search | `src/app/llms.txt/route.ts` (built from Sanity) |
| Icons & web app manifest | `src/app/favicon.ico` · `icon*.png` · `apple-icon.png` · `manifest.ts` |
| Old URL redirects (incl. old blog posts) | `next.config.ts` |

<img src=".github/assets/divider.svg" width="100%" alt="" />

## 📁 Project structure

```text
8webcom.com/
├── public/                    # Static images and icons
├── scripts/
│   └── seed-sanity.ts         # One-time Sanity content import
├── src/
│   ├── app/
│   │   ├── (site)/            # All pages: home, about-us, services, projects, careers, contacts, policies
│   │   ├── api/               # contact · careers (forms) · revalidate (Sanity webhook)
│   │   ├── studio/            # Sanity Studio at /studio
│   │   ├── llms.txt/          # llms.txt, built from Sanity
│   │   ├── sitemap.ts · robots.ts · manifest.ts
│   │   └── layout.tsx         # Root layout + sitewide JSON-LD
│   ├── components/
│   │   ├── atoms/             # Buttons, headings, reveal animations
│   │   ├── molecules/         # Section titles, cards
│   │   ├── organisms/         # Header, footer, page sections, forms
│   │   ├── providers/         # Site settings, smooth scroll
│   │   └── templates/         # Page shell, policy page template
│   ├── lib/                   # SEO, JSON-LD, default content, animations, helpers
│   ├── sanity/                # Schemas, GROQ queries, defaults, fetch + merge
│   └── types/                 # Shared TypeScript types
├── sanity.config.ts           # Studio configuration
└── next.config.ts             # Redirects and image settings
```

<img src=".github/assets/divider.svg" width="100%" alt="" />

## 📞 Contact

**8webcom.com** · 503, Sun Gravitas, Near Shyamal Cross Rd, Satellite, Ahmedabad, Gujarat 380015, India

[![Website](https://img.shields.io/badge/8webcom.com-0799B3?style=flat-square&logo=googlechrome&logoColor=white)](https://8webcom.com/)
[![Email](https://img.shields.io/badge/info@8webcom.com-F58220?style=flat-square&logo=gmail&logoColor=white)](mailto:info@8webcom.com)
[![Phone](https://img.shields.io/badge/+91_97277_00459-1F2429?style=flat-square&logo=whatsapp&logoColor=white)](tel:+919727700459)

## 📄 License

Copyright © 2011–2026 8webcom.com. All rights reserved. This code is private to 8webcom.com and may not be copied or reused without permission.

<img src=".github/assets/footer.svg" width="100%" alt="8webcom.com — Building the web since 2011" />
