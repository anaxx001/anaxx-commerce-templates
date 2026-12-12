# Velora Hair — Starter — recovered compiled build

**This is a compiled build, not source code.** It was recovered on 2026-12-12 by
crawling the live Cloudflare Pages deployment `velora-hair-starter.pages.dev` (project `velora-hair-starter`) and
downloading every file the deployed site references. It is committed here because
the original source project was lost to a machine wipe and this deployment is the
**only surviving copy** of this design.

## What this folder is

- The exact bytes the live site serves: `index.html`, the hashed JS/CSS bundle in
  `assets/`, fonts, images, favicon.
- Served as a static site as-is: `python3 -m http.server` in this folder, or deploy
  the folder to any static host. No build step, no `npm install`.
- Every file was verified byte-for-byte against the live deployment after download
  (`_recovery-manifest.json` records the URL, HTTP status, byte size and SHA-256 of
  each one).

## What this folder is not

- **Not editable source.** `assets/index-*.js` and `assets/index-*.css` are minified,
  hashed production bundles. Do not hand-edit them; a change there will not survive
  the next rebuild, and the hash in `index.html` would no longer match.
- **Not a template you can re-theme.** Brand name, colours, copy and product data are
  baked into the bundle and, where the store was data-driven, into its Supabase store
  row. Changing them means rebuilding from source.
- An editable rebuild would require reconstructing the source project (component
  structure, config, styling) from the bundle and the QA notes — i.e. re-creating the
  source, not recovering it. Nothing in this folder makes that automatic.

## Lineage

`Velora Hair — Starter` was one of the four standalone demo storefronts Anaxx Commerce pitched with,
before the runtime replaced them as the production path. The runtime's layouts were
extracted from these builds. Generic folder name on purpose: the brand lives in the
store's config, never in the template folder name.
