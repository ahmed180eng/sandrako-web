# SANDRAKO — سندركو

Arabic-first static storefront starter for Cloudflare Pages.

## Deploy
In Cloudflare Pages, connect this repository:
- Repository: `ahmed180eng/sandrako-web`
- Production branch: `main`
- Framework preset: `None`
- Build command: leave empty
- Build output directory: `/`

## Notes
The public site includes a measurement/quote request form that prepares a WhatsApp message. It intentionally does not calculate fabric consumption or final prices until the business confirms the cutting and pricing rules. The database schema exists separately, but the admin dashboard, secure authenticated data workflows, and automatic order storage are not yet implemented.
