# Flying Promotion — Next.js website

Next.js 15 (App Router + TypeScript + Tailwind CSS 3) conversion of the original single-file design,
with concise SEO-optimized content and a working "Send brief" form that appends submissions to Google Sheets.

## Quick start

```bash
npm install
cp .env.example .env.local   # on Windows: copy .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Google Sheet setup

The form posts to `POST /api/brief` (`src/app/api/brief/route.ts`). Two modes are supported — use either one.

### Option A — Apps Script Web App (recommended, simplest)

1. Open your Google Sheet → **Extensions → Apps Script**.
2. Replace `Code.gs` with the contents of [`google-apps-script/Code.gs`](./google-apps-script/Code.gs).
3. **Deploy → New deployment → Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Copy the deployment URL (ends in `/exec`) into `.env.local`:

```env
GOOGLE_SHEETS_WEB_APP_URL=https://script.google.com/macros/s/XXXXXXXX/exec
```

Every submission appends a row to the first tab:
`Timestamp | Name | Email | Scope | Message | Source | User-Agent`

> After editing `Code.gs`, redeploy (Deploy → Manage deployments → Edit → New version).

### Option B — Google Sheets API (service account)

1. In Google Cloud, enable the **Google Sheets API** and create a service account + JSON key.
2. Share the Google Sheet with the service account email as **Editor**.
3. Add to `.env.local`:

```env
GOOGLE_SHEET_URL=https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/edit
# or GOOGLE_SHEET_ID=YOUR_SHEET_ID
GOOGLE_SERVICE_ACCOUNT_EMAIL=service-account@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
GOOGLE_SHEETS_TAB_NAME=Sheet1
```

`GOOGLE_SHEET_URL` accepts the full sheet link or just the ID. The route also accepts
`GOOGLE_SHEET_LINK`, `GOOGLE_SHEETS_URL`, `GOOGLE_SHEETS_ID`, `GOOGLE_SHEET_WEB_APP_URL`, and
`GOOGLE_SHEETS_SCRIPT_URL` aliases.

If no env is configured, the form shows a clear error and the server logs what is missing.

## SEO included

- Metadata (title template, description, keywords, canonical, Open Graph, Twitter card, robots) in `src/app/layout.tsx`
- JSON-LD structured data (`ProfessionalService`, services catalog, pricing offers, `WebSite`) in `src/app/page.tsx`
- `robots.ts` and `sitemap.ts` (uses `NEXT_PUBLIC_SITE_URL`)
- Semantic sections with one `h1`, labelled sections, alt text and explicit image dimensions
- All copy lives in `src/lib/content.ts` for easy editing

## Scripts

```bash
npm run dev      # local dev server
npm run build    # production build
npm run start    # serve production build
```
