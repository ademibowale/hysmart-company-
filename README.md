# HySmart Technology Limited — Corporate Website

A responsive React + Vite corporate website for HySmart Technology Limited.

## Company information currently included
- Legal name: HySmart Technology Limited
- CAC Registration No.: RC 9893150
- Office: 15 Idera Crescent, Sagamu Shimawa, Ogun State, Nigeria
- Email: hytechcitysoftware@gmail.com
- Telephone: +234 803 913 9522
- WhatsApp: +234 808 658 5395

## Run locally
1. Install Node.js (LTS).
2. Run `npm install`.
3. Run `npm run dev`.
4. Run `npm run build` to create the production build in `dist/`.

## Deploy to Vercel
1. Create a Git repository and push this project.
2. Import the repository into Vercel.
3. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
4. Add these Vercel environment variables to enable the contact form:
   - `RESEND_API_KEY` — API key from Resend.
   - `CONTACT_TO_EMAIL` — `hytechcitysoftware@gmail.com`.
   - `CONTACT_FROM_EMAIL` — a sender address verified with Resend, e.g. `HySmart Website <website@YOUR-DOMAIN>`.
5. Redeploy after setting environment variables.

Until the email service is configured, the contact form falls back to opening the visitor's email application with the enquiry addressed to the company email.

## Before public launch
- Connect the purchased domain (domain name was not provided yet).
- Confirm product specifications, especially EnergyShare, Accounting and Supermarket. Some descriptions are intentionally conservative placeholders.
- Add real product screenshots and approved logo assets if available.
- Add only genuine client testimonials with permission; the testimonial area is clearly marked as awaiting verified reviews.
- Add privacy policy and terms once the company's policies have been approved.
- Confirm whether the listed address should be labelled as registered office or operating office.

## Logo
A clean, scalable HySmart lettermark is built into the React header/footer as SVG so it remains sharp on mobile and desktop. It can later be replaced with a separate brand asset without changing the site structure.
# hysmart-company-
