# Decisions

## 2026-12-30: Run Next.js by file path in the package scripts

**Decision:** The scripts call `node node_modules/next/dist/bin/next <command>` instead of `next <command>`.

**Context:** The project folder name contains a `;` (`4;35`). Windows uses `;` to separate `PATH` entries, so the `node_modules\.bin` directory that npm and bun add to `PATH` was split in two and `next` was not found.

**Alternatives considered:**
- Rename the folder. This removes the cause and is still recommended, but it affects open editors, terminals and other tools that refer to the path.
- Run `npx next`. It relies on the same `PATH` lookup.

**Tradeoffs:** The scripts are longer and depend on Next.js keeping its `dist/bin/next` entry file. Other `.bin` tools run by bare name still fail while the folder name contains a `;`.

## 2026-12-30: Replace the terminal look with a poster wall

**Decision:** The page is designed as a street hoarding: large pasted bills in black, green, pale paper and amber, with type that changes width to fit each bill.

**Context:** The old design (neon green on near-black, thin serif headline, monospace labels, fake terminal, custom cursor) looked machine-made. The audience was confirmed as marketing-led businesses, and black and green had to stay.

**Alternatives considered:** a storyboard strip, a media calendar, a promotional flyer with a coupon form, boxed sets on a shelf, and a conventional split layout.

**Tradeoffs:** Posters are a familiar look for creative studios. The design relies on large pictures, and the current ones are illustrative.

## 2026-12-30: Publish no unconfirmed proof

**Decision:** Client counts, years of experience, former employers, prices and results were removed everywhere, including JSON-LD. Pictures are labelled as illustrative.

**Context:** The owner confirmed that none of them are real yet.

**Alternatives considered:** Keeping the prices only, which was offered and declined.

**Tradeoffs:** The page has less proof and visitors must ask for a price. Search results lose the price data.

## 2026-12-30: Ship pre-compressed images instead of using the Next.js optimizer

**Decision:** Pictures are committed as WebP and `images.unoptimized` is `true`.

**Context:** `sharp` fails to load its DLL while the project path contains a `;`, so the optimizer cannot run in this folder.

**Alternatives considered:** Renaming the folder, which would fix this and the script problem above.

**Tradeoffs:** Phones download the full-size WebP (50 to 85 KB each) instead of a smaller version, and new images must be compressed by hand.
