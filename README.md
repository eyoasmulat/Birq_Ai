# Birqai ERP website

A responsive public product website built with React, TypeScript, Tailwind CSS, Vite, Framer Motion and Lucide icons.

## Run locally

1. Install Node.js 20.19+ or 22.12+.
2. Run `npm install`.
3. Run `npm run dev` and open the local address shown in the terminal.

Run `npm run typecheck` to check TypeScript. Run `npm run build` to generate the static frontend in `dist`, and `npm run preview` to preview the build locally.

## Project structure

~~~text
src/
  components/       Shared UI, header, footer, hero, sections and dialogs
  pages/            Route pages (Home sections are composed in App.tsx)
  data/             Typed navigation, module, workflow and pricing content
  config/           Shared site contact details and plan names
  hooks/            Small reusable React hooks
  router.tsx        Single route map, client-side navigation and title helper
  styles/           Tailwind theme and shared component styles
  types/            Shared TypeScript interfaces and types
  App.tsx           Route composition and shared state
  main.tsx          React entry point
  vite-env.d.ts     Environment variable types
public/             Static images and SVG assets
scripts/            Local artwork generator
vite.config.ts      Vite configuration and dev/preview enquiry API
tsconfig.json       Strict TypeScript settings
~~~

## Color palette

Theme tokens are defined in `src/styles/tailwind.css`; shared component styles are in `src/styles/components.css`.

| Color | Value |
| --- | --- |
| Navy | `#00008B` |
| Brand blue | `#304B80` |
| Lavender | `#EEE7F0` |
| Accent blue | `#155EEF` |

Run `node scripts/generate-hero.mjs` to regenerate the local hero backdrop (uses Node.js built-in modules only).

## Website settings

Copy `.env.example` to `.env.local` and fill in the available values. Restart the development server after changes. `VITE_*` settings are included at build time.

- `VITE_BIRQAI_LOGO_URL` points to the official logo asset; defaults to `/birqai-logo.webp` in `public`.
- `VITE_ERP_SCREENSHOT_URL` optionally overrides the dashboard preview screenshot in `src/components/Preview.tsx`.
- `VITE_AIT_EMAIL`, `VITE_AIT_PHONE` and `VITE_AIT_ADDRESS` override the contact details in `src/config/site.ts`, which are shared by the header/footer and contact page.
- `ENQUIRY_DIRECTORY` defaults to `data`. The local API writes enquiries to `enquiries.jsonl` in that directory.
- `SALES_WEBHOOK_URL` optionally receives each saved enquiry as JSON. Notification failures are logged and the saved enquiry remains available locally.

The enquiry API runs in the Vite development and preview servers, with basic validation, origin checking, rate limiting and a honeypot field. A static-only deployment needs a separately hosted enquiry API with persistent storage, HTTPS and spam protection.

## Before publication

- Approve the copy, mission, vision, values, prices and plan limits.
- Supply the official logo, real ERP screenshots and verified contact details.
- Replace the placeholder privacy notice with Birqai's approved privacy policy.
- Verify the contact delivery workflow and test links and forms at mobile, tablet and desktop widths, including 200% zoom and `prefers-reduced-motion`.

The current logo and dashboard illustration are placeholders. Prices are sample values from the supplied documentation.
