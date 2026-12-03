# Willowbrook Family Dental — Website

A full marketing website for a fictitious local dental practice, built as a portfolio
demonstration of the kind of site a real dental (or other professional service) business
would commission for **$2,000–$5,000+**.

> **Note:** Willowbrook Family Dental, its doctors, address, phone numbers (555-prefixed,
> reserved for fictional use), and patient testimonials are all invented for this project.

## Tech Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** (`@tailwindcss/forms`, `@tailwindcss/typography`)
- **lucide-react** for icons
- Deploys to **Vercel**; version-controlled with **Git**

No backend/database is required — content lives in `src/lib/site-data.ts`, and the contact
form posts to a Next.js API route.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve the production build locally
npm run lint    # ESLint
```

## Project Structure

```
src/
  app/                     Routes (App Router)
    page.tsx               Home
    about/
    services/
      page.tsx             Services overview
      [slug]/page.tsx       General/Cosmetic/Implants/Emergency (dynamic route)
    doctors/
    testimonials/
    insurance/
    faq/
    blog/
      page.tsx             Blog index
      [slug]/page.tsx       Individual posts
    contact/
    api/contact/route.ts   Contact form endpoint (validation + spam protection)
    sitemap.ts             Generates /sitemap.xml
    robots.ts              Generates /robots.txt
    opengraph-image.tsx    Generates /opengraph-image (social preview card)
    icon.tsx / apple-icon.tsx   Generated favicons
  components/              Shared UI (Header, Footer, cards, form, map embed, etc.)
  lib/
    site-data.ts           All practice content: doctors, services, testimonials, FAQs, blog posts
    metadata.ts             Shared per-page SEO metadata helper
```

To point this at a real practice, most of what needs to change lives in `src/lib/site-data.ts`
(name, address, phone numbers, hours, doctors, services, insurance list) plus the images
referenced there.

## Technical Requirements Checklist

- **Mobile responsive** — Tailwind breakpoints throughout; hamburger nav below `lg`.
- **Accessible** — semantic landmarks, skip-to-content link, labeled form fields, accordion
  and dropdown components with proper `aria-expanded`/`aria-controls`, visible focus rings,
  and color contrast checked against WCAG AA for all button/link text.
- **SEO-friendly** — per-page `<title>`/description via `generateMetadata`/`pageMetadata`,
  canonical URLs, JSON-LD structured data (`Dentist`, `FAQPage`, `Review`, `BlogPosting`,
  `Physician`), descriptive alt text, and a real content hierarchy (one `<h1>` per page).
- **Fast loading** — fully static-generated pages (`○`/`●` in the build output — no page
  needs a database at request time except the contact form), `next/image` for automatic
  image optimization, self-hosted Google Fonts via `next/font` (no render-blocking font
  requests), first-load JS under ~103 kB per route.
- **HTTPS** — provided automatically by Vercel; the app also sets `X-Content-Type-Options`,
  `X-Frame-Options`, `Referrer-Policy`, and a `Permissions-Policy` header in `next.config.mjs`.
- **Semantic HTML** — `<header>`, `<nav>`, `<main>`, `<footer>`, `<article>`, `<figure>`,
  proper heading order, `<dl>`/`<dt>`/`<dd>` for hours and key facts.
- **Proper metadata & Open Graph images** — every route sets Open Graph + Twitter card
  metadata; `/opengraph-image` is generated on the fly with `next/og`.
- **Sitemap & robots.txt** — `src/app/sitemap.ts` and `src/app/robots.ts` (Next.js metadata
  routes), live at `/sitemap.xml` and `/robots.txt`.
- **Contact form with spam protection** — `src/components/ContactForm.tsx` +
  `src/app/api/contact/route.ts`:
  - Honeypot field, hidden from sighted users and skipped by screen readers/tab order.
  - Time-trap: rejects submissions completed implausibly fast after page load.
  - Server-side field validation (name/email/phone format, message length).
  - A small in-memory rate limiter per IP.
  - Works out of the box (logs submissions server-side); wire up an email provider (see
    below) to actually receive them.

## Contact Form Emails

The form works immediately without any configuration — submissions are validated and logged
server-side. To have submissions emailed to the front desk, sign up for
[Resend](https://resend.com) (or swap in your own provider in
`src/app/api/contact/route.ts`), then set in `.env.local` (copy from `.env.example`):

```
RESEND_API_KEY=your_key_here
CONTACT_TO_EMAIL=frontdesk@yourdomain.com
CONTACT_FROM_EMAIL=onboarding@resend.dev
```

## Deploying

### 1. Push to GitHub

```bash
git remote add origin https://github.com/<your-username>/<repo-name>.git
git branch -M main
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub repository.
2. Framework preset auto-detects as **Next.js** — no configuration needed.
3. Add any environment variables from `.env.example` under **Settings → Environment
   Variables** if you're wiring up the contact form's email delivery.
4. Deploy. Vercel provisions HTTPS automatically.
5. Once you have a real domain, update `practice.domain` in `src/lib/site-data.ts` so
   canonical URLs, the sitemap, and Open Graph tags all point at the right place.

## Security Notes

`npm audit` currently flags several advisories against the installed Next.js 14.2.x line —
this list has grown since the project was first built, as new CVEs are disclosed against
Next.js over time (DoS via Server Actions and the Image Optimizer, cache poisoning,
request smuggling in rewrites, and a couple of RCEs tied to AVIF/SVG handling in the Image
Optimization API, among others). Two unrelated moderate/critical advisories (`cross-spawn`,
`source-map-js`, both build-tooling dependencies, not shipped to the browser) were already
patched here with a non-breaking `npm audit fix`.

This project doesn't use a custom server, i18n routing, or WebSocket upgrades, which rules
out several of the remaining advisories' attack paths, and AVIF/SVG output is not enabled in
`next.config.mjs` (`images.formats`, and `dangerouslyAllowSVG` is left unset), which covers
the two RCEs tied to those formats. That said, the remaining list is long enough, and
includes enough server-side DoS/cache-poisoning issues, that **upgrading to a current Next.js
major version before any real production launch is a genuine recommendation, not just a
formality** — re-run `npm audit` for the current list, and budget real testing time since a
major-version bump (the fix tool currently offers Next.js 16) changes some App Router APIs.

## Keeping Dependencies Current

Because JavaScript's ecosystem moves fast, run `npm outdated` and `npm audit` again before
any new deploy if time has passed since you last pulled this code — new advisories get
disclosed against even actively-maintained packages regularly, and this isn't a one-time
checklist item.

## Content Notes

- **Doctor and patient photos** are free-to-use stock photography from Unsplash — swap in
  real photos of the actual practice and team before launch.
- **Testimonials** are fictional and should be replaced with real, consented patient reviews.
- **Google Map** embeds a fictional address; update `practice.mapsEmbedSrc` and
  `practice.mapsLinkHref` in `site-data.ts` with the real address.
