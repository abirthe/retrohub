# RetroHub

A store for digital goods: game keys, in-game top-ups, gift cards, subscriptions, rentals and custom orders.
Customers pay by bKash (or card through Stripe), an admin checks the payment, and the code appears on the
customer's order page and in an email. Two Telegram bots handle customer questions and alert you to new
payments. Built with React, TypeScript, Supabase and Cloudflare Workers.

Every name a customer sees comes from settings, so the store runs under your brand. New here? Follow `START-HERE.md`.

## What it does

### The shop
- Catalogue with categories, platform and region tags, search and filters. Works on phones.
- Cart for signed-in customers and guests, kept separately per account on shared devices.
- Top-ups ask for the player ID (and server, where the game needs one) before checkout.
- Custom orders: customers request something you don't list, and you get a Telegram alert.
- Prices and stock are read again from the database when an order is created (`src/lib/orderApi.ts`), so a changed price in the browser has no effect.

### Payments
- **bKash.** The checkout shows your bKash number and the fee you pass on, then asks for the transaction ID. `submit_order_payment` checks that the customer owns the order and that the ID looks valid, and moves the order to `payment_submitted`. A transaction ID used before is flagged to the admin. Unpaid orders expire after a timer.
- **Card (optional).** `create-checkout-session` opens a Stripe hosted checkout. It converts taka to US dollars at a fixed rate of 122 set in the function, and refuses orders under ৳65 (Stripe's $0.50 minimum). Change the rate before you go live.

### Orders
- Statuses: `pending → payment_submitted → payment_verified → sourcing → fulfilled`, or `cancelled` / `refunded`.
- Customers see each order's progress and, once fulfilled, the code with a copy button.
- Order emails go out through Resend (`send-order-email`).

### Admin dashboard (`/admin`)
- Today's revenue, profit (sale price minus your cost price), order count and the orders waiting on you.
- Verify payment, deliver a code, hold, cancel (stock goes back) or refund.
- Manage products, prices and custom orders.
- Every admin action is logged in `admin_action_logs` with who did it, the status before and after, and the reason.
- Admin access is checked in the database with `has_role(auth.uid(), 'admin')`.

### Telegram bots (optional)
- **Customer bot** (`customer-bot`). Answers questions about orders, payment and the catalogue. A customer sends an order ID and gets its status and code. It uses xAI Grok when an `XAI_API_KEY` is set and built-in answers when it isn't. Customers can ask for a person at any time; you reply from the admin bot, and `/resolve` hands them back. The bot's name is set by `SUPPORT_BOT_NAME`.
- **Admin bot** (`telegram-webhook`). Alerts you to new orders, payment submissions (with duplicate warnings), custom requests and low stock (3 or fewer). Commands include `/orders`, `/order <id>`, `/verify <id>`, `/deliver <id> <code>`, `/cancel`, `/hold`, `/refund`, `/summary`, `/stock`, `/custom`, `/remind`, `/reply <chat> <message>`, `/resolve <chat>` and `/help`. Only the chat ID in `ADMIN_CHAT_ID` can use it.
- Both check Telegram's secret-token header and ignore repeated deliveries of the same update.

### Reminders
`.github/workflows/pending-orders-reminder.yml` runs every two hours and reminds you about orders still waiting.

## Stack
| Layer | Technology |
| :--- | :--- |
| App | React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, TanStack Query |
| Backend | Supabase: Postgres with row level security, Auth with Google sign-in, Edge Functions (Deno) |
| Hosting | Cloudflare Workers (`worker.js`, with a per-IP rate limit through the Workers rate-limiting binding) |
| Optional services | Stripe (cards), Resend (email), Telegram (bots), xAI Grok (bot answers) |
| Tests | Vitest: 52 tests, plus 9 licence-check tests |

## Run it locally
Needs Node 22 or later and a Supabase project.

1. Install:
   ```bash
   npm ci
   ```
2. Copy `.env.example` to `.env` and fill the Supabase values and your store settings (below).
3. Run every file in `supabase/migrations/` in order, in the Supabase SQL editor.
4. Start it:
   ```bash
   npm run dev
   ```
   Open http://localhost:3000.

### Store settings
| Variable | What it does |
| :--- | :--- |
| `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` | Your Supabase project (see `.env.example` for the exact names) |
| `VITE_STORE_NAME` | Store name in the header, page titles, legal pages and emails. "PixelVault" or "Pixel Vault" shows as a two-tone wordmark |
| `VITE_LEGAL_NAME` | The business name in the footer and legal pages |
| `VITE_SITE_URL` | Your store's address |
| `VITE_SUPPORT_EMAIL`, `VITE_SUPPORT_TELEGRAM` | Support contacts shown to customers |
| `VITE_BKASH_NUMBER`, `VITE_BKASH_FEE_PERCENT` | Where customers pay, and the fee you pass on (default 1%) |

Edge function secrets, set with `supabase secrets set`: `SITE_URL`, `STORE_NAME`, `SUPPORT_BOT_NAME`,
`BKASH_NUMBER`, `BKASH_FEE_PERCENT`, `CUSTOMER_BOT_USERNAME`, `FROM_EMAIL`, plus the tokens for the services
you use (`TELEGRAM_BOT_TOKEN`, `CUSTOMER_BOT_TOKEN`, `TELEGRAM_WEBHOOK_SECRET`, `ADMIN_CHAT_ID`, `RESEND_API_KEY`,
`STRIPE_SECRET_KEY`, `XAI_API_KEY`). `docs/supabase/` describes each function.

## Check it
```bash
npm run typecheck
npm run lint
npm test            # 52 tests
npm run build       # runs the licence check first
```
CI runs type checks, lint, tests and a build on every push (`.github/workflows/ci.yml`).

## Deploy
1. Deploy the edge functions you use:
   ```bash
   npx supabase functions deploy send-order-email --no-verify-jwt
   npx supabase functions deploy customer-bot --no-verify-jwt
   npx supabase functions deploy telegram-webhook --no-verify-jwt
   npx supabase functions deploy create-checkout-session --no-verify-jwt
   npx supabase functions deploy generate-ai-text --no-verify-jwt
   ```
2. Copy `wrangler.json.example` to `wrangler.json`, then:
   ```bash
   npm run deploy:worker
   ```
3. Point each Telegram bot's webhook at its function, with your `TELEGRAM_WEBHOOK_SECRET`.

## Your catalogue
The store ships empty. Add your own products, prices and images from the admin dashboard. You need the right to sell every product and to use every image and brand name you list.

## Layout
```
src/
  pages/            shop, product, checkout, payment, orders, custom order, admin, legal pages
  components/       layout, home, payment, admin and shared UI
  config/store.ts   every store-specific setting in one place
  lib/              order and email helpers
supabase/
  migrations/       database schema, policies and functions, applied in order
  functions/        customer-bot, telegram-webhook, send-order-email, create-checkout-session, generate-ai-text
scripts/            database, Stripe sync and catalogue maintenance tools
docs/               merchant guide and backend notes
worker.js           Cloudflare Worker: static files, SPA routes, rate limit
```

## Licence
Sold copies are covered by the commercial licence in `LICENCE.txt`, which comes with your download. It is not open source: do not resell or redistribute the code.
