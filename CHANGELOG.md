# Changelog

All notable changes to RetroHub are documented in this file.  
Format: [Keep a Changelog](https://keepachangelog.com/en/1.0.0/) — Versions follow [Semantic Versioning](https://semver.org/).

---

## [Unreleased]

### Added

- Security workflow: gitleaks secret scan of the full git history and a dependency audit at high severity, on every push, pull request and weekly.
- Dependabot: grouped weekly minor and patch updates.
- `docs/RUNBOOK.md` (deploy, rollback, restore, key rotation, provider outage, incident) and `docs/SECURITY.md` (OWASP ASVS 5.0 level 1 checklist).
- Release workflow: a `v*.*.*` tag runs the full gate and attaches the buyer zip and its SHA-256 to a GitHub release.
- Nightly encrypted database backup workflow (`backup.yml`), kept 30 days.
- `scripts/README.md`; Stripe scripts moved to `scripts/stripe/`.

### Changed

- Sales page demo: product buttons take their accessible name from their visible text (WCAG 2.5.3), so voice control can select them.
- Security headers now apply to every path, not only `/index.html`, so SPA routes get the CSP too. CSP drops `'unsafe-eval'` and `'unsafe-inline'` for scripts and adds Stripe frame, HSTS, COOP and Permissions-Policy.
- Build tooling: Vite 8, Vitest 5, React SWC plugin 4, React Router 7. Lint now fails on any warning.
- Packager writes real zip files on Linux (CI) as well as Windows.

### Removed

- Cloudflare Workers and GitHub Pages deploy paths (`worker.js`, `wrangler.json`, `.assetsignore`, `deploy-pages.yml`, the SPA-fallback build plugin) and the unused Supabase CLI downloader. Vercel is the only deploy target (ADR-006).


### Added

- **Xbox Game Accounts for Rent Category (`rent`)**:
  - Full support for console account rentals under the **Rent** category with dedicated emerald glow styling and `KeyRound` iconography.
  - Initial catalog seeded with **6 Xbox Game Accounts** (including 15-day and 30-day rental tiers for Accounts 1 & 2, 30-day tiers for Accounts 3–6, including the 14-game pack and 44-game Ultimate Vault).
  - Prominent **"\*FIRST LOGIN, THEN PAYMENT"** trust banner in `Index.tsx`, `ProductCard.tsx`, `ProductPurchaseCard.tsx`, and `ProductFeatures.tsx`, reassuring customers they can log into their console and test game downloads before payment.
- **Admin Control & Future Rental Product Management**:
  - **Inventory Tab**: Dedicated "Game Rent" category bucket with live product count, instant price editing, stock adjustments, and search filtering.
  - **Add Product Dialog**: Added `rent` category selection and a 1-click **"✨ Insert Rental Template"** helper button that pre-populates standardized rental policy, game list structure, rental duration, and console instructions.
  - **Edit Product Dialog**: Category selection updated with `rent` support for managing existing inventory.
- **Automated Test Coverage**:
  - Added `src/test/rentProducts.test.ts` with 5 unit tests validating category resolution, subcategory assignment, variant deduplication, and rental policy parsing. All 52 Vitest tests passing.

## [1.3.0] — 2026-09-28

### Added

- **24/7 AI Customer Support Bot** (`@your_support_bot`): Full `customer-bot` Supabase Edge Function powered by **xAI Grok** (`grok-beta`).
  - Natural language understanding for order inquiries, game top-up help, bKash payment walkthroughs, and product questions.
  - Instant order lookup by 6–8 char short ID, full UUID, or customer email — reveals status, items, amounts, and delivered codes.
  - Multi-turn session persistence via new `customer_support_sessions` PostgreSQL table.
  - Graceful AI-to-interactive-menu fallback when API quotas or network issues occur.
  - Deployed as `supabase/functions/customer-bot` (no JWT verification required for public customer access).
  - Automated Telegram command registration via `setMyCommands` (`/start`, `/track`, `/faq`, `/help`).
- **Bidirectional Live Support Relay & Human Escalation Isolation**: Seamlessly connects customers in `@your_support_bot` requesting human assistance directly into the Merchant Admin Bot (`@your_admin_bot`).
  - **Zero Interruption Invariant**: The merchant admin bot is alerted _only_ when the customer explicitly requests human assistance via interactive buttons (`escalate_*`) or human commands (`/human`, `/agent`, `/support`, `/staff`). Normal customer service inquiries never ping or bother the merchant.
  - **Dual-Engine Customer Service ft. Grok**: Powered by xAI Grok (`grok-2-latest`, `grok-2`, `grok-beta`) with a built-in high-IQ Retro Chan Natural Intelligence engine for store guidance, bKash payment walkthroughs, order lookup, and delivery timelines.
  - **Two-Way Merchant Relay**: The merchant replies directly to the customer using `/reply <chat_id> <message>`, inspects open tickets via `/tickets`, and resolves tickets with `/resolve <chat_id>` or the inline `[✅ Mark Resolved]` button. Customers can also self-resume AI support with `[🤖 Resume with Retro Chan AI]`.
- **Per-User Cart Isolation**: `CartContext` now scopes each cart to `cart_${userId}` (authenticated) vs `cart_guest` (anonymous), eliminating cross-account cart leakage when multiple Google accounts are used on the same device.
- **Universal Cross-Device Background Video Engine**: Complete overhaul of `BackgroundAnimation.tsx`.
  - HLS.js MSE engine with dedicated Web Worker offloading (`enableWorker: true`) — main UI thread fully free.
  - Native HLS on iOS/Safari, MSE HLS on Android/Desktop. Autoplay recovery via passive gesture listener on first touch/scroll.
  - User-controlled ambient animation intensity toggle in `ShopHeader`.
  - `touch-action: manipulation` applied globally to eliminate the 300ms mobile tap delay.
- **Expanded Test Suite**: 27 unit tests across 3 suites — `cartContext.test.ts` (5 tests), `example.test.ts` (15 tests), `pages.test.tsx` (7 tests).
- **`/inspect` Admin Bot Command**: Registered as an alias for `/order`; `🔍 Inspect` inline button callback now works seamlessly.
- **Google OAuth-Only Auth**: `Auth.tsx` simplified to one-click Google sign-in, removing legacy email/password UI.
- **Deployment Chunk Self-Healing**: `vite:preloadError` listener + `lazyWithRetry` + `ErrorBoundary.tsx` prevents infinite reload loops on hashed-chunk deployment.
- **`docs/supabase/BACKEND_ARCHITECTURE.md`**: Comprehensive backend reference documenting Edge Functions, security RPCs, migration series, and required secrets.
- **`docs/MERCHANT_SYSTEM_OVERVIEW.md`**: Updated to document Dual Telegram Bot Architecture (Section 8) and expanded Solo Merchant Operational Playbook (Section 10).
- `supabase/migrations/20260927000002_customer_support_sessions.sql` — Multi-turn support session tracking table with RLS.
- `supabase/migrations/20260927000003_fix_security_linter_warnings.sql` — Resolved `SECURITY DEFINER` and RLS linter findings.
- `supabase/migrations/20260927000004_fix_database_linter_performance_warnings.sql` — Added missing FK indexes.
- `supabase/migrations/20260927000005_drop_safe_unused_indexes.sql` — Dropped redundant indexes.
- `supabase/migrations/20260927000006_drop_obsolete_stock_validation.sql` — Removed deprecated stock trigger.

### Changed

- `package.json`: Version bumped to `1.3.0` with Node engine requirement `>=22.0.0`.
- `README.md`: Updated all feature sections (Sections 7–10), tech stack, repository structure, and deployment instructions to reflect v1.3.0.
- `scripts/README_SCRIPT.md`: Updated test count to 27 tests across 3 suites.
- `.env.example`: Added `CUSTOMER_BOT_TOKEN` and `VITE_XAI_API_KEY` to the environment template.

### Fixed

- **Chromium / Mobile Video Playback Stalls**: Resolved video engine freeze and black screen on mobile devices by prioritizing MSE worker pipeline before falling back to native media players.
- **300ms Mobile Click Delay**: Eradicated mobile tap latency across buttons and navigation menus via global viewport touch handling.
- **Cross-Account Session Bleed**: Prevented cart item collision when different users log in from the same shared client browser.
- **Vite Chunk Deployment Errors**: Fixed `ChunkLoadError` crashes following CDN deployments through automatic error-boundary reload retry interception.
- **Database Schema Linter Warnings**: Fixed 12 database warnings regarding unindexed foreign keys, mutable function search paths, and storage bucket RLS.
- **Mobile Video Play Button Overlay**: Completely suppressed native browser/WebKit play button icons on mobile and iOS Safari by decoupling poster thumbnails from the `<video>` element, enforcing strict WebKit media control suppression in CSS, and smoothly crossfading video once frames begin rendering.
- **Order Tracking Redundancy**: Removed non-functional manual order search input in `Orders.tsx` and streamlined direct Telegram bot deep links.

### Removed

- Removed legacy email/password authentication form in favor of frictionless, secure Google OAuth 2.0.
- Removed deprecated database triggers for manual stock verification in favor of transactional relational locks.
- Removed heavy 8.4s uncompressed raster hero graphic in favor of zero-weight GPU gradients.

### Performance & Core Web Vitals

- **LCP < 300ms**: Eliminated 8.4s hero image decode bottleneck; replaced decorative `<img>` with GPU-accelerated CSS gradients in `HeroSection.tsx`.
- **INP < 50ms**: Removed CPU-intensive `feGaussianBlur` SVG filter; decoupled `toast()` from `CartContext` via `queueMicrotask`; wrapped interactions in `startTransition`.
- **CLS = 0.00**: Introduced 8-card skeleton grid with exact card dimensions; pre-allocated layout heights on catalog sections.
- **Font Delivery**: Removed render-blocking `@import` from `index.css`; added preconnect and async font stylesheet.
- **Edge Caching**: `Cache-Control: public, max-age=31536000, immutable` for hashed static assets; `stale-while-revalidate` for media.
- **Favicon**: Compressed from 463 KB → 16.8 KB (96% reduction).

### Security

- `customer_support_sessions` table gated by RLS — customers only see their own session history.
- `CUSTOMER_BOT_TOKEN` stored exclusively in Supabase secrets; never exposed client-side or committed to Git.
- Per-user cart isolation prevents cross-account session data bleed.
- Cloudflare rate limiter upgraded documentation: 150 req/60s per client IP.

---

## [1.2.0] — 2026-09-26

### Added

- Vite `manualChunks` vendor splitting: `react-vendor`, `supabase-vendor`, `ui-vendor`, `icons-vendor`
- Telegram inline keyboard buttons (Cancel / Verify) on new order notifications
- Short ID resolver (6–8 char prefix matching across 100 most recent orders)
- `supabase/migrations/20260927000001_secure_order_payment_and_pricing.sql`

### Security

- `submit_order_payment` SECURITY DEFINER RPC enforces ownership and prevents table-level UPDATE access
- Duplicate TrxID fraud detection across payment submissions
- HTML `escapeHtml()` applied to all Telegram message dynamic inputs

---

## [1.1.0] — 2026-09-24

### Added

- `Accounts` and `Service` product categories
- Instant code delivery flag on eligible products
- Admin action audit log (`admin_action_logs` table)
- Custom orders board in Admin dashboard

---

## [1.0.0] — 2026-09-21

### Added

- Initial production release
- React 18 + TypeScript + Vite 5 SPA
- Supabase PostgreSQL with RLS and SECURITY DEFINER RPCs
- bKash payment flow with TrxID validation
- Customer order dashboard with digital code reveal
- 24/7 Telegram admin bot (`@your_admin_bot`) with order fulfillment commands
- GitHub Actions: automated 2-hour pending order reminder cron
- Cloudflare Workers deployment with `worker.js` SPA 404 rewrite
- Google OAuth 2.0 authentication with open-redirect protection
- WebP hero asset (69% compression, `<link rel="preload">`)

[Unreleased]: https://github.com/YOUR-ACCOUNT/retrohub/compare/v1.3.0...HEAD
[1.3.0]: https://github.com/YOUR-ACCOUNT/retrohub/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/YOUR-ACCOUNT/retrohub/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/YOUR-ACCOUNT/retrohub/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/YOUR-ACCOUNT/retrohub/releases/tag/v1.0.0
