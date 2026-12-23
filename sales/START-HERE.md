# Start here

RetroHub is a digital-goods store (game keys, top-ups, gift cards, subscriptions, rentals) with
checkout, manual or gateway payment checks, order tracking, an admin dashboard and Telegram bots for
support. It runs on your own Supabase project and Cloudflare Workers.

## Steps
1. Create a Supabase project. Run every file in `supabase/migrations/` in order. Deploy the functions in `supabase/functions/` and set their secrets (`docs/` lists them).
2. Copy `.env.example` to `.env` and fill the Supabase values (and Telegram, Google, xAI if you use them).
3. Set your licence key from the Gumroad receipt: `RETROHUB_LICENCE_KEY=...`. One key = one Supabase project.
4. `npm ci`, then `npm run build`. The first build prints a `RETROHUB_LICENCE_TOKEN`. Add it to your host's build environment (hosted builds start empty each time) together with the key and the VITE variables.
5. Copy `wrangler.json.example` to `wrangler.json`, then `npm run deploy:worker`.
6. Add your own catalogue from the admin dashboard. Check you have the right to sell each product and use each image.

## Your licence
- `npm run licence` shows the state. Moving to another project: `npm run licence -- --release` first.
- The check runs when you build. Without a valid key you can still develop and run the store; you cannot build a new release.
- If the licence server can't be reached, builds go on for 14 days after the last good check.

## Support
- Your tier (Standard or Professional) is shown on your purchase receipt.
- For help, or to book the Professional setup call, reply to your purchase receipt email.
- Standard: email support and 12 months of updates. Professional: priority support (reply within
  1 business day), the setup call and 24 months of updates. New versions arrive in your Gumroad library.

Read `LICENCE.txt` before using it for clients.
