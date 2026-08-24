# Juridico Consultancy & Partners — Premium Website

A from-scratch rebuild of [juridico.co.in](https://juridico.co.in/) designed around the concept **"The Architecture of Law"** — charcoal ink and warm ivory editorial surfaces, Cormorant Garamond display serif over Manrope grotesk, hairline rules, clause-style section numbering (§ 01), a cursor-reactive perspective grid hero, and restrained bronze-gold accents.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000

```bash
npm run build   # production build (Turbopack)
npm run start   # serve production build
npm run lint    # eslint
```

## Stack

| Layer      | Choice                                                        |
| ---------- | ------------------------------------------------------------- |
| Framework  | Next.js 16 (App Router, RSC, Server Actions), React 19        |
| Language   | TypeScript                                                    |
| Styling    | Tailwind CSS v4 (`@theme` tokens in `app/globals.css`)         |
| Animation  | Motion (`motion/react`) + canvas 2D for the hero environment  |
| Fonts      | `next/font/google` — Cormorant Garamond + Manrope (self-hosted) |

No WebGL. All "3D" environments are lightweight `<canvas>` scenes with IntersectionObserver pausing, DPR caps, static fallbacks on touch/mobile and full `prefers-reduced-motion` support.

## Routes

```
/                        Home (hero → intro → locations → practice → philosophy → architecture → team → testimonials → CTA)
/about                   Firm story: Understand / Strategize / Protect / Execute + vision statement
/practice                Practice area index
/litigation              17 representation matters + full drafting index + court documentation note
/debt-recovery           Services + animated recovery pathway (CLAIM → NOTICE → PROCEEDINGS → RECOVERY → RESOLUTION)
/intellectual-property   Services + scroll-linked IP ecosystem network
/compliance-management   Compliance matrix (Register / License / Approve / Maintain)
/team                    Full editorial bios for all four partners
/blog                    "Legal Insights" — CMS-ready empty state ("Insights are being prepared.")
/contact                 Offices, hours, contact form
/appointment             Consultation request form (date/time slots)
/404                     Branded not-found page
```

Legacy trailing-slash URLs redirect via `next.config.ts`.

## Content model (edit here, not in pages)

All factual content extracted from the existing site lives in `content/`:

- `content/site.ts` — name, phone, email, WhatsApp, hours, socials, nav
- `content/offices.ts` — Registered Office, Dwarka Court, Saket Court + 8 cities
- `content/practices.ts` — all four practice areas with complete service lists
- `content/team.ts` — partner bios and expertise tags
- `content/testimonials.ts` — client quotes (preserved wording)
- `content/insights.ts` — article array; add objects matching the `Insight` type to publish posts

Team photos live in `public/team/`. Drop real replacements with the same filenames to update them.

## Forms

Contact and appointment forms use a Server Action (`app/actions.ts`) with:

- shared validation (client UX + server re-validation)
- honeypot spam field
- loading state, accessible error/success states (`aria-live`, `role="alert"`)
- honest confirmation copy — no fake calendar integration

Submissions are currently logged server-side. To deliver them by email, wire your SMTP/resend provider inside `persist()` in `app/actions.ts` using environment variables (never commit keys).

## SEO

- Per-page titles/descriptions/canonicals, OpenGraph + Twitter cards, dynamic OG image (`app/opengraph-image.tsx`)
- `LegalService` JSON-LD in root layout; `ItemList` of `Person` on `/team`; opening hours schema
- `app/sitemap.xml` + `app/robots.txt`
- No fabricated ratings/reviews schema

## Accessibility

Skip link, focus-visible rings, keyboard mega-menu + fullscreen mobile menu with Esc/focus-trap/scroll-lock, semantic landmarks, labelled form fields, `prefers-reduced-motion` disables parallax/canvas motion/preloader animation.

## Design tokens

Palette, easing, keyframes and component classes are centralized in `app/globals.css` (`@theme` block + `@layer components`). Adjust brand colors there once.

## Reference research log

Interaction concepts were inspected from the reference libraries and re-expressed inside Juridico's own system — no proprietary source copied (concepts only, per license caution):

| Reference | Technique inspected | Where it landed |
| --- | --- | --- |
| Vengeance UI — Wave Grid | Cursor-trail ripple field over a depth grid; instanced-mesh WebGL + GLSL post-processing | Re-expressed as canvas 2D: cursor-driven perspective projection (`GridCanvas`) + expanding gold ripple rings along the pointer path (`components/backgrounds/GridCanvas.tsx`). WebGL deliberately rejected for performance budget |
| Motion — CTA sections | Magnetic pill CTA; multi-state button (idle/loading/success) | `components/system/Magnetic.tsx` spring-pull wrapper on hero + CTA-banner buttons; multi-state submit already in `components/forms/fields.tsx` |
| Motion — core | Scroll-linked transforms, masked line reveals, AnimatePresence transitions | Philosophy scroll illumination, `AnimatedLines`, testimonial vertical slide, `app/template.tsx` |
| UIverse / 21st.dev | Editorial hover-reveal rows, tactile borders, number indicators | `PracticeRows`, service index hover states, mega menu items |
| Anime.js | SVG path drawing / staggered sequences | Architecture diagram `pathLength` draw-in, recovery pathway line, staggered reveals — all via Motion primitives to keep one animation engine |
| PatternCraft | Geometric grid/pattern section textures | `.grid-bg` / `.grid-bg-dark` tokens used across hero, philosophy, footer, 404 |

