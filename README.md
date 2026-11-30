# Travel Groups and Tours (React + Vite PWA)
1. `npm install`, then `npm run dev` (UI only) or `npx vercel dev` (UI + contact API).
2. Copy `.env.example` to `.env`. Use a Zoho app-specific password (Zoho Mail > Security > App Passwords).
3. Add licensed photos to `public/img/`: hero, tours, hotels, flights, cars, courier, tickets, gallery-1..6 (.jpg). Missing files show a grey placeholder.
4. Deploy to Vercel (`api/contact.js` runs as a serverless function; set the 3 env vars there).
5. Fill in your real business details in `business` in `src/data.js` (registered name, registration number, phone, WhatsApp, hours, address). Empty fields are simply not shown.

## Build and pre-rendering
`npm run build` builds the app, then pre-renders every route (home, services, prices, countries, each country, contact) to static HTML in `dist/` and writes `dist/sitemap.xml`. Add a country in `src/data.js` and it gets its own page, meta tags and sitemap entry. Country photos go in `public/img/countries/<slug>.jpg`.
Login and Register are marked noindex and left out of the sitemap.
After deploy, add the site in Google Search Console and submit `https://travelgroups.tours/sitemap.xml`.

## Before launch
Fees and discounts in `src/data.js` are SAMPLE values. Replace them with your real terms.
Add real client reviews to `reviews` in `src/data.js`; the reviews section stays hidden until there is at least one.
Check `/cancellations`, `/terms` and `/privacy` in `src/App.jsx` against your actual policies, and set `policy.feeRule` in `src/data.js` to your real service-fee refund rule.