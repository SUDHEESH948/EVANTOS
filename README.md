# EVANTOS — Caterers & Event Planners

Single-page catering and event planning website for EVANTOS in Koppam, Pattambi, Kerala. The site is a static Next.js frontend; inquiries are prepared for WhatsApp and are not stored.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Project structure

```text
src/
├── app/                 # App Router page, layout, global styles, site icon
├── components/
│   ├── layout/          # Navigation, footer, mobile action bar
│   ├── sections/        # Hero, about, services, menus, gallery, inquiry, contact
│   └── ui/              # Shared brand and image placeholder components
├── data/                # Services, menus, and gallery content
└── lib/                 # WhatsApp links and inquiry validation/formatting

public/
├── images/              # Approved local event photography
├── logo/                # Approved EVANTOS logo assets
├── robots.txt
└── sitemap.xml
```

The photography currently uses labeled Unsplash stock placeholders. Replace those URLs in `src/data/` and the hero/about sections with approved EVANTOS photos before launch. Update the canonical URL in `public/sitemap.xml` if the production domain differs from `evantos.in`.

## Build

```bash
npm run build
```

The Next.js config outputs a static site in `out/`.
