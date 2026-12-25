# scripts

Build-time scripts stay at the top level; everything else is a one-off operator tool, grouped by area.
None of the one-off tools runs in CI or during a build.

| Path | What it is | Runs in |
|---|---|---|
| `licence-check.mjs`, `licence-check.test.mjs` | Licence gate checked before every build, and its tests | `prebuild`, CI |
| `package.mjs` | Builds the buyer zip into `dist-zip/` | `npm run package`, release workflow |
| `database/` | Schema setup, product seed SQL, a migration helper | By hand, against a scratch project first |
| `seeding/` | Catalog seeders (top-ups, gift cards, variants) | By hand |
| `maintenance/` | Clean-ups: duplicates, spam, stock and image fixes | By hand |
| `images/` | Product image matching and clean-up | By hand |
| `pricing/` | Price updates from a market snapshot (`market_scraped.json`) | By hand |
| `stripe/` | Sync products to Stripe, remove stale prices | By hand |

## Running a one-off tool safely

1. Export the variables it reads (each script lists them at the top: usually `SUPABASE_URL`,
   `SUPABASE_SERVICE_ROLE_KEY`, sometimes `STRIPE_SECRET_KEY`). Never paste keys into a script.
2. Run it against a staging project first. Most of these write to the live catalog.
3. Take a backup first (Actions → backup → Run workflow) if it deletes or rewrites rows.
