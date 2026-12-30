# STAR log

## 2026-12-30: `next` not found because of a semicolon in the folder name

- **Situation:** The app would not start under npm or bun. Both reported that `next` was not found, although `node_modules/.bin/next.cmd` existed. The latest commit had also changed the package name to `Flying Promotion`, which breaks npm's naming rules and looked like the cause.
- **Task:** Find the real cause and get the app running without moving the project folder.
- **Action:** Ran both package managers and saw that npm accepted the name and failed later, when looking up the command. Printed the `PATH` npm builds and found the project path split at the `;` in `4;35`. Confirmed it with two stub projects that differed only in a `;` in the folder name: only the one with the `;` failed. Changed the scripts to run Next.js by file path and changed the package name to `flying-promotion`.
- **Result:** `npm run dev`, `bun run dev` and `npm run start` each served the home page, CSS and an image with status 200, and `/api/brief` rejected an empty brief with 400 as designed. `npm run build` and the type check passed.

## 2026-12-30: Redesign from a generic dark template to a poster wall

- **Situation:** The site looked machine-made: fake terminal, typewriter text, custom cursor, simulated video players and proof claims that turned out not to be real.
- **Task:** Give it a distinct look for marketing-led businesses, keep the black and green, publish only confirmed facts, and leave the brief API and section anchors working.
- **Action:** Confirmed audience and facts first, then compared sketched directions. Rebuilt the sections around one `.bill` component class, used the Anybody font's width axis to fit type to each poster, and moved `BriefProvider` above the header so services picked anywhere reach the form. Found that `overflow: hidden` let the browser scroll the hero sideways when a poster took focus, and switched the sections to `overflow: clip`. Replaced `next/image` optimisation with pre-compressed WebP because `sharp` cannot load from a path containing `;`.
- **Result:** The type check passed and 17 browser checks passed, covering service picking, keyboard control, the mobile menu, the form payload, anchors and reduced motion. There was no horizontal overflow at 390, 820, 1280, 1440 and 1920 px. The five pictures went from 7.4 MB as PNG to 346 KB as WebP.
