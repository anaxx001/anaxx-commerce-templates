# Anaxx Commerce — Storefront Templates

Permanent, off-sandbox copies of the storefront projects Anaxx Commerce builds for vendors.
Two kinds of folder live here, and they are not interchangeable:

- **Source templates** — a complete, buildable project: `npm install && npm run build` and you
  get a deployable `dist/`.
- **Recovered builds** — a compiled `dist/` recovered from a live Cloudflare Pages deployment
  because the source was lost. Serves as-is, but it is **not** editable source. Every folder
  of this kind says so in its own `README.md`.

## Source templates

| Folder | Brand | Stack | Notes |
| --- | --- | --- | --- |
| `skincare/skincare-starter/` | NÉRIA SKIN (Starter tier) | React 18 + Vite 5 + TypeScript | Data-driven: products load from Supabase `public.store_products` via the store's slug. Forest / ivory / beige identity. |

Each source folder keeps its own `README.md` and `QA-REPORT.md` from the original delivery.

## Recovered builds (compiled, not source)

These four were recovered on **2026-12-12** by crawling the live pages.dev deployments and
downloading every asset they reference. The source projects were destroyed by a machine
wipe; these folders are the only surviving copy of those designs. Generic names on purpose:
the brand lives in a store's config, never in the template folder name.

| Folder | Original project | Deployment crawled | Files | Bytes |
| --- | --- | --- | --- | --- |
| `wig/wig-starter/` | velora-hair-starter | `velora-hair-starter.pages.dev` | 43 | 3,648,895 |
| `wig/wig-growth/` | velora-hair-growth | `velora-hair-growth.pages.dev` | 43 | 3,957,401 |
| `skincare/skincare-growth/` | neria-skin-growth | `neria-skin-growth.pages.dev` | 7 | 349,761 |
| `skincare/skincare-starter/_bundle/` | neria-skin-starter | `neria-skin-starter.pages.dev` | 6 | 339,808 |

Counts and bytes above exclude the `README.md` added to each folder. `skincare/skincare-starter/`
is the source project and is untouched; the recovered build for that design sits beside it in
`_bundle/` so the two never collide.

Each recovered folder contains `_recovery-manifest.json`: the source URL, HTTP status, byte
size and SHA-256 of every file, so a future copy can be checked against these bytes.

What they are good for: reference for the runtime's layouts, a working demo to point at, and
the starting point for a bespoke build. What they cannot do: be re-themed or edited in place.
`assets/index-*.js` is minified and content-hashed by Vite; any edit breaks the hash in
`index.html` and will not survive a rebuild. An editable version means reconstructing the
source, which is real work, not an extraction.

## Archives

`_archives/` holds the source zips that were recovered from the build sandbox, kept as-is so
a future extraction can be checked against the original bytes:

- `_archives/velora-hair-starter-template.zip` — Velora Hair Starter (source, if it extracts).

## Build (any source template)

```bash
cd skincare/skincare-starter
npm install
npm run build      # tsc -b && vite build  → dist/
npm run preview    # local preview on :4173
```

## Serve (any recovered build)

```bash
cd wig/wig-starter
python3 -m http.server 8080      # no build step, no dependencies
```

## Adding a template

1. Copy the delivered source tree into a new folder under the right category
   (`skincare/`, `wig/`, `fragrance/`, …).
2. Point its store config at the new store's slug.
3. Add the folder to the right table above, and say plainly whether it is source or a
   recovered build.
4. Push. Never edit or overwrite a template in place after a vendor has gone live on it — add
   the change as a new commit and redeploy the store.
