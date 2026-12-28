# SteelX Décor — full site source export

This ZIP is a snapshot of the currently implemented website, not a prebuilt static HTML site.

## Run locally
1. Install Node.js 22+ and Bun.
2. Open a terminal in this folder.
3. Run `bun install --frozen-lockfile`.
4. Run `bun run dev` and open the local address printed in the terminal.

## Included
- All implemented pages, templates, styles, tests, and configuration.
- The complete 6,800-design catalogue data used for 20,400 colour-page URLs.
- Original image pointers and local copies of every referenced asset under `public/__l5e/assets-v1/`, preserving the existing URLs for portability.
- Project context and task notes in `chat.md` and `roadmap.md`.

## Excluded
Repository metadata, installed dependencies, caches, generated build output, private platform metadata, and secrets. Dependencies are restored from package.json and bun.lock.

## Existing limitations
Most catalogue pages still show Coming soon. Enquiries are not sent or stored. Real videos, a downloadable catalogue, and some confirmed product details are not supplied. Earlier contact refinements and site-wide consistency requests are not implemented in this snapshot. See chat.md for details. Google Fonts and external maps/contact destinations require internet access.

The reported src/pages/NotFound.tsx error names a file that does not exist in this project. No speculative code replacement was made.
