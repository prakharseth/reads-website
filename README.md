# READS — Rural Education and Development Society website

The full READS website as a Next.js 16 project. Every photo, logo, font and
report PDF is inside `public/`, so the site never depends on another server.

## Run it on your computer

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

## Publish it

**Vercel (simplest):** upload this folder to a GitHub repository, choose
"Add New → Project" in Vercel, pick the repository and press Deploy. No
settings need changing.

**Any Node.js server:**

```bash
npm install
npm run build
npm start          # serves on port 3000 (set PORT to change)
```

Optional: set `NEXT_PUBLIC_SITE_URL` (for example `https://www.readsorg.com`)
to the address the site is served from, so share previews and canonical links
point at it.

## Where things live

| What | Where |
| --- | --- |
| All page text, menus, contact details, figures, galleries | `src/lib/site.ts` |
| Members, their roles and write-ups | `src/lib/team.ts` (photos in `public/images/team`) |
| News and project articles | `src/lib/reads-posts.ts` |
| Awards & Achievements | `src/lib/awards.ts` |
| Page layouts | `src/views/*.tsx` (one file per page) |
| Page addresses, titles and share descriptions | `src/app/**/page.tsx` |
| Header, footer and shared sections | `src/components/layout/` |
| Colours, fonts and styles | `src/styles.css` |
| Photos, logos, fonts, PDFs | `public/images`, `public/fonts`, `public/reports` |
| Old addresses that forward to new pages | `next.config.ts` |

The Donate page makes a UPI QR code with the donor's amount for the account in
`payment` (`src/lib/site.ts`). It takes no payment itself and stores no donor
details; the receipt request opens the donor's own email app.

The contact form opens the visitor's own email app with the message filled
in; it does not store messages, so no database is needed.

The map on the Contact page and videos in Resources are shown live from
Google Maps and YouTube, which is how those services are meant to be used.
