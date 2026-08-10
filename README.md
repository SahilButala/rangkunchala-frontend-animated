# Rangkunchala Art Gallery — One Page Website

React + Vite + Tailwind. Static one-pager, no backend.

## Setup

```
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
```

## Folder structure (trimmed from the standard project template)

```
src/
├── assets/        images, icons
├── components/    one folder per section (Header, Hero, About,
│                  Services, WhyChooseUs, Gallery, Contact, Footer)
├── layouts/       MainLayout wraps Header + Footer around page content
├── hooks/         useScrollSpy — highlights active nav link on scroll
├── utils/         navigation.js — single source of truth for nav sections
├── config/        seo.js — meta title/description/canonical
├── App.jsx        assembles all sections in order
└── main.jsx       entry point
```

Dropped from the usual template, since this is a single static page:
- `api/`, `services/` — no backend calls
- `store/` — no global state to manage
- `routes/`, `guards/` — no multi-page routing to protect
- `pages/` — only one page exists; it's `App.jsx`

## Still to do

- Swap placeholder copy in each section for real content
- Add real gallery images to `src/assets/images` and wire them into `Gallery.jsx`
- Finalize color palette in `tailwind.config.js` (currently placeholder `primary`/`accent`)
- Point the contact form at a form service (e.g. Formspree) if a working submit is needed — doesn't require an `api/` folder
- Confirm final domain for `canonical` in `index.html` and `src/config/seo.js`
