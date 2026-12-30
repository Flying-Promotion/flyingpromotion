# Architecture

Next.js 15 App Router, React 19, TypeScript and Tailwind CSS 3. There is no database.

## Components

- `src/app/layout.tsx`: metadata, viewport, fonts (Anybody with its width axis, and Schibsted Grotesk, through `next/font/google`).
- `src/app/page.tsx`: composes the page and emits JSON-LD.
- `src/components/`: page sections. `BriefProvider`, `Header`, `Hero`, `Work`, `Solutions`, `Pricing`, `Contact` and `ScopeButton` are client components. `icons.tsx` holds the inline SVG icons.
- `src/app/globals.css`: the poster system (`.display`, `.bill`, `.bill-sheets`, `.bill-lap`, `.bill-quiet`), the hoarding background on `body`, the focus ring and the paste animations. Design rules are in [DESIGN.md](../DESIGN.md).
- `public/images/`: WebP pictures, `paper.webp` (crease texture), `hoarding.webp` (painted boards) and `og.png`. `images.unoptimized` is set in `next.config.ts`.
- `src/lib/content.ts`: site config and most of the copy.
- `src/app/robots.ts`, `src/app/sitemap.ts`: metadata routes.

## Brief form data flow

1. `BriefProvider` holds the selected scopes in `useState` and exposes them through `useBrief()`. It wraps the whole page, so the header can show the count.
2. `Hero`, `ScopeButton` and `Contact` call `toggleScope`; `Pricing` calls `addScope`. Values come from `scopeOptions` in `content.ts`.
3. `Contact` sends the form to `POST /api/brief`.
4. The route validates the input, then stores it through the first configured option:
   - an Apps Script web app (`google-apps-script/Code.gs`), or
   - the Google Sheets API, using a service-account JWT signed with `node:crypto`.

## API routes

| Route | Responses |
|---|---|
| `POST /api/brief` | 200 stored (or honeypot filled), 400 invalid input, 502 storage failed, 503 not configured |

Sheet columns: Timestamp, Name, Email, Scope, Message, Source, User-Agent.

## External services

Google Apps Script or Google Sheets API with Google OAuth, and Google Fonts.

## Script startup

The `package.json` scripts run `node node_modules/next/dist/bin/next <command>`, so they do not look up `next` through `PATH`.
