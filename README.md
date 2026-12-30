# Atika Yousaf — Marketing Portfolio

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
| Name, email, phone, photo, location, bio, journey | `src/data/profile.js` |
| Headline campaign numbers | `src/data/stats.js` |
| Services | `src/data/services.js` |
| Portfolio projects | `src/data/projects.js` |
| Client brands | `src/data/clients.js` |
| Testimonials | `src/data/testimonials.js` |
| Process steps | `src/data/process.js` |
| Menu and platform ticker | `src/data/navigation.js` |
| Colours (light and dark), fonts, spacing | `src/styles/tokens.css` |

Page titles and meta descriptions also live in `index.html`.

## Before launch

- [ ] Send a test enquiry and call the number to check the contact details in `profile.js`.
- [ ] Confirm Atika is happy with the portrait (`public/atika.jpg` and `public/atika-avatar.jpg`).
- [ ] Get each client's permission to be featured and have them check their wording in `clients.js`.
- [ ] Add real, approved quotes to `testimonials.js` to show the Reviews section.
- [ ] Have the client approve all wording, services, platforms and process timings.
- [ ] Confirm the campaign figures and that Preesoft is happy for this work to be shown.
- [ ] Once the domain is known, add `og:url` and a full-URL `og:image` in `index.html`.

Facts about Atika come from their résumé and the public view of their LinkedIn profile.

## Deploy

Build command `npm run build`, output folder `dist`. Redirect rules for Vercel (`vercel.json`) and
Netlify (`public/_redirects`) are included so project pages load directly.
