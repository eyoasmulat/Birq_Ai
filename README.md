# AIT Operation ERP website

A responsive public product website built with React, Tailwind CSS, Vite and Lucide icons.

## Run locally

1. Install Node.js 20.19+ or 22.12+.
2. Run `npm install`.
3. Run `npm run dev` and open the local address shown in the terminal.

Run `npm run build` to generate the static frontend in `dist`. Run `npm run preview` to preview the build locally.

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
