# Atika Yousaf — Social Media Portfolio

An animated, responsive portfolio built with React, Vite, React Router and Framer Motion.

## Run it

Requires Node 22.12 or newer.

```bash
npm install
npm run dev       # http://localhost:5173
npm run lint
npm run build     # output in dist/
npm run preview   # serve the production build
```

## Folder structure

```text
public/                 Static files (favicon, redirects, portrait photo)
src/
  app/                  App root and routes
  pages/                One component per route
  features/             Page sections, each with its own components, hooks and styles
    about/  clients/  contact/  hero/  portfolio/  process/  results/  services/  testimonials/
  components/
    layout/             Navbar, footer, page shell
    ui/                 Reusable building blocks (Button, Icon, Reveal, ...)
  data/                 All editable content
  hooks/                Shared hooks
  utils/                Plain helper functions
  styles/               Design tokens and global CSS
```

Components use CSS Modules (`*.module.css`) placed beside them. `@/` is an alias for `src/`.

## Editing content

| What | File |
| --- | --- |
| Name, email, photo, location, bio, journey | `src/data/profile.js` |
| Headline campaign numbers | `src/data/stats.js` |
| Services | `src/data/services.js` |
| Portfolio projects | `src/data/projects.js` |
| Client brands | `src/data/clients.js` |
| Testimonials | `src/data/testimonials.js` |
| Process steps | `src/data/process.js` |
| Menu and platform ticker | `src/data/navigation.js` |
| Colours, fonts, spacing | `src/styles/tokens.css` |

Page titles and meta descriptions also live in `index.html`.

## Before launch

- [ ] Add `email` in `profile.js` (until then the form copies the message and opens LinkedIn).
- [ ] Confirm Atika is happy with the portrait (`public/atika.jpg` and `public/atika-avatar.jpg`).
- [ ] Get each client's permission to be featured and have them check their wording in `clients.js`.
- [ ] Replace the sample testimonials with approved real quotes, or empty the list to hide the section.
- [ ] Confirm the healthcare service and its deliverables are something the client offers.
- [ ] Have the client approve all wording. Services and process timings are drafts.
- [ ] Confirm the campaign figures and that Preesoft is happy for this work to be shown.
- [ ] Check the numbers quoted in the hero chips (`src/features/hero/PhoneShowcase.jsx`).
- [ ] Add the degree name to the journey entry (it is hidden on the public profile).

Facts about Atika come from the public view of their LinkedIn profile, read in November 2026.
Projects marked "Concept" use invented brands, and their figures are targets, not results.

## Deploy

Build command `npm run build`, output folder `dist`. Redirect rules for Vercel (`vercel.json`) and
Netlify (`public/_redirects`) are included so project pages load directly.
