# Flying Promotion website

Single-page marketing site for a studio that makes campaigns (film, reels, ads), websites and the software behind them, with a "Send brief" form that appends submissions to a Google Sheet. Google Sheets setup steps are in the [README](../README.md).

## Setup and commands

```bash
npm install                  # or: bun install
copy .env.example .env.local # optional; needed for the brief form
npm run dev                  # or: bun run dev, then http://localhost:3000
npm run build
npm run start
```

- Type check: `node node_modules/typescript/bin/tsc --noEmit`
- There are no automated tests.
- `npm run lint` is defined, but ESLint is not in `devDependencies`.
- Do not put a `;` in the project folder's name; see [DECISIONS.md](DECISIONS.md).

## Environment variables

| Name | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL, Open Graph, sitemap, robots |
| `GOOGLE_SHEETS_WEB_APP_URL` | Option A: Apps Script `/exec` URL |
| `GOOGLE_SHEET_URL` or `GOOGLE_SHEET_ID` | Option B: target sheet |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY` | Option B: service account |
| `GOOGLE_SHEETS_TAB_NAME` | Option B: tab name, default `Sheet1` |

Accepted aliases are listed in the README. With nothing configured, a valid brief gets a 503.

## Features

- Sections: hero, campaigns, services, process, ways to work, contact.
- Visitors add services to their brief from the hero posters, campaigns, services and ways to work. The header counts them and the contact form lists and sends them.
- Product facts, including which claims may be published, are in [PRODUCT.md](../PRODUCT.md).
- Brief form with server-side validation and a honeypot field.
- SEO metadata, JSON-LD, `robots.txt` and `sitemap.xml`.

## Changelog

### 2026-12-30
- Redesigned the page as a poster wall, keeping the black and green. Removed the terminal, typewriter, custom cursor, marquee, orbit graphics and simulated video players.
- Removed unconfirmed claims from the copy, metadata and JSON-LD: client and shipping counts, years of experience, former employers, prices and campaign results.
- Added campaign scopes (brand film, social reels, ad creative, website) to the brief form. The API payload is unchanged.
- Images are served as pre-compressed WebP. Added a new icon and share image.
- Added `PRODUCT.md` (confirmed facts) and `DESIGN.md` (design rules).
- Fixed `dev`, `build`, `start` and `lint` failing to find `next` when the project path contains a `;`.
- Changed the package name to `flying-promotion` in `package.json`, `package-lock.json` and `bun.lock`.
- Added the `docs/` folder.
