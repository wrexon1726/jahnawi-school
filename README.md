# Jahnawi School

Website for Jahnawi School (Jahnawi Vidya Mandir), Gola, Ramgarh — built with Next.js (App Router), JavaScript, Tailwind CSS v4, Lenis and GSAP.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build — run it before every deploy
npm run check    # lint + formatting
```

## Pages

| Path              | Page                                                           |
| ----------------- | -------------------------------------------------------------- |
| `/`               | Home                                                           |
| `/about`          | Story, motto, mission and values                               |
| `/academics`      | Stages (LKG–8), subjects, teaching approach, assessment        |
| `/admissions`     | Process, age guide, documents, **enrolment form**, FAQs        |
| `/facilities`     | Campus facilities and the hostel                               |
| `/student-life`   | Activities, celebrations and events                            |
| `/gallery`        | Filterable photo gallery with a full-screen viewer             |
| `/contact`        | Details, map and the **contact form**                          |
| `/privacy-policy` | Privacy policy                                                 |
| `/terms`          | Terms of use                                                   |

Old addresses (`/activityevent`, `/admission`, `/privacy`…) redirect in `next.config.mjs`.

## The school's details in one place

`src/config/site.js` is the single source of truth: name, description, school facts (founded, classes, motto), admissions session and classes, contact details, address, map, socials, colours and the list of pages (`siteRoutes`). It feeds every page title and description, the structured data for Google, `sitemap.xml`, `robots.txt`, `llms.txt`, the favicon and social card, the menus and the contact details on the pages.

Empty values (phone, email, office hours, socials) are hidden on the live site and show as dashed hints in development.

Content lists live in `src/data/`: photos, stats, testimonials, FAQs, academics, admissions, facilities, activities, gallery.

## Forms → Google Sheets

Both forms save to one Google spreadsheet, each in its own tab — **Contact Enquiries** and **Admissions** — created automatically with a bold, frozen header row on the first submission. New rows get a reference number (`ENQ-…` / `ADM-…`, also shown to the parent) and a **Status** column set to `New` for the office to update.

Setup (`.env.local` locally, Environment Variables on the host — see `.env.example`):

1. In Google Cloud, create a service account, enable the **Google Sheets API** and add a JSON key.
2. Set `GOOGLE_SHEET_ID`, `GOOGLE_CLIENT_EMAIL` and `GOOGLE_PRIVATE_KEY` (the key in quotes, with its `\n`s).
3. Share the spreadsheet with the service account's email as an **Editor**.

The older `NEXT_PUBLIC_GOOGLE_*` names still work as a fallback, but rename them — anything prefixed `NEXT_PUBLIC_` is allowed into browser code.

How it works:

- `src/lib/forms.js` — every field and rule, shared by the browser and the server, so they always agree.
- `src/lib/formHandler.js` — JSON/size checks, honeypot, rate limit (5 per visitor per 10 minutes), duplicate protection, validation, a 20-second deadline.
- `src/lib/sheets.js` — Google Sheets: tab set-up, appending rows (stored as plain text, never run as formulas) and turning Google's errors into clear messages.
- `src/app/api/contact` and `src/app/api/admission` — the two endpoints.

Responses: `200 { ok, reference }` · `400` unreadable · `413` too large · `415` not JSON · `422 { errors }` per field · `429` too many tries · `502/503/504` storage problems. Parents always see a plain-language message; the exact cause (missing variable, sheet not shared, API disabled…) is written to the server log.

The admission form keeps an unfinished application in the parent's browser for 7 days, so they can continue where they left off.

## Folder structure

```
public/
  fonts/<family>/          Inter Tight, Inter, Instrument Serif (.woff2), declared in src/styles/fonts.css
  icons/                   the school's own illustrations
  images/common/           campus and event photos (listed in src/data/photos.js)
  logo.svg                 the emblem for search engines
src/
  app/                     routes — each page.js sets its metadata and lists its sections
    **/loading.js          skeleton screens shown while a page loads
    api/contact/, api/admission/   form endpoints
  components/
    layout/                SiteLayout, Header, MobileMenu, Footer (with the CTA card), Logo
    sections/<page>/       one folder per page, one file per section
    forms/                 FormField, FormAlert / FormSuccess
    loading/               PageSkeleton
    ui/                    Button, Badge, SectionHeading, PageHero, Photo, Accordion, Skeleton, NavLink…
    animation/             PageAnimations — scroll animations switched on by data attributes
    providers/             Providers, LenisScroll
  config/site.js           ← the school
  data/                    content lists
  lib/                     seo.js, schema.js, gsap.js, forms.js, formHandler.js, sheets.js, submitForm.js
  styles/                  globals.css (tokens, layout classes) and fonts.css (typography)
```

## Add a page

1. Add it to `siteRoutes` in `src/config/site.js` — `nav: true` puts it in the menus.
2. Create `src/components/sections/<page>/` with one file per section and an `index.js`.
3. Create `src/app/<page>/page.js` (and a `loading.js` with `<PageSkeleton />`):

```jsx
import PageAnimations from "@/components/animation/PageAnimations";
import { EventsList } from "@/components/sections/events";
import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/ui/PageHero";
import { pageSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata("/events");

export default function EventsPage() {
  return (
    <>
      <JsonLd data={pageSchema("/events")} />
      <PageHero
        path="/events"
        title={
          <>
            School <em>events</em>
          </>
        }
        text="…"
      />
      <EventsList />
      <PageAnimations />
    </>
  );
}
```

## Design system

`src/styles/fonts.css`: font faces, families, the root size every `rem` scales from (15px on phones, 16px at the 1440px design), h1–h6 sizes for mobile and desktop, and text styles. `src/styles/globals.css`: colours, spacing, container, radius, shadows and shared classes.

- **Headings:** `h1`–`h6`, one `h1` per page; wrap one word in `<em>` for the italic serif accent. Borrow a size with `.h1`–`.h6`.
- **Text:** `text-body-lg`, `text-body`, `text-caption`, `text-eyebrow`, `text-cta`, `text-stat`.
- **Colours:** `brand` (school green), `brand-deep`, `brand-soft`, `mint`, `ink`, `paper`, `muted`, `line`, `surface`, `accent`, `error`, `success`.
- **Layout:** `container`, `section`, `pt-page`, `px-gutter`, `py-section`, `mt-stack`, `gap-grid`; `card`, `field`, `skeleton`; `tone-dark` for text on green panels.
- **Shape:** `rounded-card`, `rounded-media`, `rounded-panel`; `shadow-card`, `shadow-float`.

## Animations

Add a data attribute — no animation code in the section; `<PageAnimations />` at the end of each page sets them up once the page has loaded:

- `data-heading-effect` / `data-para-effect` — lines rise out of a mask
- `data-img-effect` — an image fades in (opacity only)
- `data-reveal` — fades up; `="stagger"` for children one by one; `="fade"` for opacity only
- `data-parallax="0.15"` — an image drifts with the scroll

## Launch checklist

- [ ] `src/config/site.js`: school phone, email, office hours, street and PIN code, socials, map link
- [ ] `src/data/testimonials.js`: real parent quotes (with permission); check facilities, documents and age guide with the school
- [ ] Privacy policy and terms: have the school review them (retention period, contact)
- [ ] Env vars on the host: `NEXT_PUBLIC_SITE_URL` and the three `GOOGLE_*` values
- [ ] Send one test from each form and check both tabs appear in the spreadsheet
- [ ] A real logo and favicon (replace `public/logo.svg`, `src/app/icon.js`, `apple-icon.js`)
- [ ] Google Search Console: verify, submit `/sitemap.xml`; a Google Business Profile for the school
