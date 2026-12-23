# AIT Operation ERP website

A responsive public product website built with React, TypeScript, Tailwind CSS, Vite and Lucide icons.

## Run locally

1. Install Node.js 20.19+ or 22.12+.
2. Run `npm install`.
3. Run `npm run dev` and open the local address shown in the terminal.

Run `npm run build` to generate the static frontend in `dist`. Run `npm run preview` to preview the build locally.

## Project structure

~~~text
src/
  components/       Shared UI, navigation, logo, preview and dialogs
  sections/         Home, About, How It Works, Features, Benefits, Pricing and Contact
  data/             Typed navigation, module, workflow and pricing content
  types/            Shared TypeScript interfaces and types
  App.tsx           Page composition and shared state
  main.tsx          React entry point
  index.css         Tailwind theme and shared styles
  vite-env.d.ts     Environment variable types
vite.config.ts      Vite configuration and enquiry API
tsconfig.json       Strict TypeScript settings
~~~

## Color palette

The palette is inspired by the supplied sign-in screenshot. Theme colors are defined in `src/index.css`.

| Color | Value |
| --- | --- |
| Navy | `#14234B` |
| Brand blue | `#304B80` |
| Lavender | `#F1EAF4` |
| Pink accent | `#D5A0C3` |

Run `npm run typecheck` to check the TypeScript interfaces and application code.
## Home page artwork

The full-width background is an original, locally rendered city illustration at `public/ait-city-hero.png`. To regenerate it, run `node scripts/generate-hero.mjs`. The renderer uses Node.js built-in modules.

The home page uses a separate artwork layout on smaller screens. Module cards open the corresponding feature details.
## Website settings

Copy `.env.example` to `.env.local` and fill in the available values. Restart the development server after changes. Frontend settings are included at build time.

- `VITE_ERP_LOGIN_URL` opens the existing ERP login page.
- `VITE_AIT_LOGO_URL` and `VITE_ERP_SCREENSHOT_URL` can point to official image assets. Local images can be placed in `public` and referenced with paths such as `/ait-logo.png`.
- `VITE_AIT_EMAIL`, `VITE_AIT_PHONE`, and `VITE_AIT_ADDRESS` display contact details when supplied.
- `VITE_AIT_LINKEDIN_URL` and `VITE_AIT_TELEGRAM_URL` display social links when supplied.
- `ENQUIRY_DIRECTORY` defaults to `data`. The local API writes enquiries to `enquiries.jsonl` in that directory.
- `SALES_WEBHOOK_URL` optionally receives each saved enquiry as JSON. Notification failures are logged and the saved enquiry remains available locally.

The enquiry API runs in the Vite development and preview servers. A static-only deployment will need a separately hosted enquiry API. For a public launch, arrange a persistent backend, sales notification delivery, HTTPS and spam protection with the hosting team.

## Before publication

- Approve the copy, mission, vision, values, prices and plan limits.
- Supply the official logo, real ERP screenshots, login URL and contact details.
- Replace the privacy notice with AIT's approved privacy policy.
- Verify the contact delivery workflow and test links and forms on mobile and desktop.

The current logo and dashboard illustration are placeholders. Prices are sample values from the supplied documentation.


