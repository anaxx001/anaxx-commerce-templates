# Anaxx Commerce — Storefront Templates

Permanent, off-sandbox copies of the storefront source projects Anaxx Commerce builds for
vendors. Every folder here is a **complete, buildable source project**: no external service,
no partial extraction, no secret credential. Clone the repo, `cd` into a template folder,
`npm install && npm run build`, and you get a deployable `dist/`.

## Templates

| Folder | Brand | Stack | Notes |
| --- | --- | --- | --- |
| `skincare/neria-starter/` | NÉRIA SKIN (Starter tier) | React 18 + Vite 5 + TypeScript | Data-driven: products load from Supabase `public.store_products` via the store's slug. Forest / ivory / beige identity. |

Each folder keeps its own `README.md` and `QA-REPORT.md` from the original delivery.

## Archives

`_archives/` holds the source zips that were recovered from the build sandbox, kept as-is so
a future extraction can be checked against the original bytes:

- `_archives/velora-hair-starter-template.zip` — Velora Hair Starter\.

## Build (any template)

```bash
cd skincare/neria-starter
npm install
npm run build      # tsc -b && vite build  → dist/
npm run preview    # local preview on :4173
```

## Adding a template

1. Copy the delivered source tree into a new folder under the right category
   (`skincare/`, `hair/`, `fragrance/`, …).
2. Point its `src/config/store-config.ts` at the new store's slug.
3. Add the folder to the table above.
4. Push. Never edit or overwrite a template in place after a vendor has gone live on it — add
   the change as a new commit and redeploy the store.
