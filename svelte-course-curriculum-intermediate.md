# Svelte 5 / SvelteKit Course — Intermediate Phase Master Curriculum

> **Scope**: Module 8 (Database) → Module 17 (Remote Functions) — upgrading the Trading Indicators marketing site into a full SaaS
> **Prerequisite**: Beginner phase complete (deployable marketing site from Project 1)
> **Target Audience**: Students who have built and deployed the Trading Indicators marketing site
> **End Goal**: Student can build a real SaaS with auth, payments, product delivery, and dashboards
> **Tech Stack**: SvelteKit 5, Svelte 5 (runes), Supabase (Auth + PostgreSQL), Stripe, Resend/Postmark
> **Future Phases**: Advanced (real-time trading room) phase exists but is out of scope for this document

---

## Vision

The Intermediate phase **upgrades the same project** students built in Beginner. No greenfield app—everything builds on the Trading Indicators marketing site. Users can sign up, buy indicators, access them in a dashboard, and receive license keys.

**Teaching philosophy**: Every lesson includes a **Teaching section** explaining *what* we're doing, *why* it works this way, and *how* it fits into real-world SaaS architecture. Students should finish able to build their own SaaS from scratch.

---

## Tech Stack

| Area | Choice | Rationale |
|------|--------|-----------|
| Database | Supabase (PostgreSQL) | Auth + DB in one; generous free tier; excellent SvelteKit examples |
| Auth | Supabase Auth | Integrated with DB; email/password + OAuth; built-in session handling |
| Payments | Stripe | Industry standard; Checkout for one-time + subscriptions; webhooks |
| Email | Resend or Postmark | Simple API; transactional emails; deliverability |
| Product delivery | License keys + gated downloads | Store keys in DB; serve files behind auth |

**Note on remote functions**: SvelteKit remote functions (experimental, 2.27+) are covered in Module 17 as an optional advanced topic.

---

## Pedagogical Principles (Same as Beginner)

1. **Teach thinking, not just typing** — Every concept includes "why" before "how"
2. **Break things on purpose** — Intentional error exercises where appropriate
3. **Git from day one** — Every lesson includes git workflow
4. **Real-world context** — Trading/finance domain throughout
5. **Progressive complexity** — Each lesson builds exactly on what came before
6. **Copy-paste friendly** — Every code block is complete and runnable
7. **Terminal commands explicit** — Every CLI interaction spelled out with expected output
8. **No assumed knowledge** — Intermediate concepts are explained in detail

---

## Prerequisites Checklist

Before starting Module 8, ensure your Beginner project (Trading Indicators marketing site) is complete. Verify the following:

**Routes:**
- `/` — Home page with hero, features, testimonials
- `/indicators` — Indicators listing
- `/indicators/[slug]` — Individual indicator detail pages
- `/about` — About page
- `/contact` — Contact page with form

**Key files:**
- `src/lib/data/indicators.ts` — Indicator data (we will migrate this to Supabase)
- `src/lib/types/` — Type definitions (Indicator, etc.)
- `src/routes/+layout.svelte` — Root layout with Header, Footer
- `src/app.css` — Design tokens (CSS variables)

**Working features:**
- Navigation and active link styling
- Contact form with server-side validation
- Newsletter signup (if implemented)
- SEO meta tags, sitemap.xml, robots.txt

**Deployable state:** Your site runs locally with `pnpm dev` and can be built with `pnpm build`. If any of the above is missing, complete the relevant Beginner lessons (Modules 5–7) first.

---

## Module 8: Database and Data Layer

**Goal**: Replace static data files with a real database. Students understand tables, migrations, and server-side queries.

### 8.1 — Supabase Setup

**Concepts covered:**
- Creating a Supabase project (dashboard walkthrough)
- Project URL and anon/service role keys
- Connection string and environment variables
- Installing `@supabase/supabase-js`
- Creating a server-side Supabase client (`$lib/server/supabase.ts`)
- `.env` and `.env.example` for Supabase URL and keys

**Teaching section:**
Supabase is a hosted PostgreSQL database with built-in auth, real-time subscriptions, and storage. We use it because it combines database and authentication in one service, reducing the number of integrations you need to learn. The anon key is safe to use on the client (with Row Level Security), but our server-side code will use the service role key for admin operations. Never commit keys to git—always use environment variables.

**Hands-on**: Create Supabase project, add env vars, create `$lib/server/supabase.ts` that exports a server-only client.

**Git checkpoint**: Commit "Add Supabase and server client setup"

### 8.2 — Schema Design

**Concepts covered:**
- Relational database concepts: tables, primary keys, foreign keys
- Tables we need: `indicators`, `profiles`, `purchases`, `subscriptions`, `license_keys`
- `indicators` — id, slug, name, tagline, description, price_stripe_id, etc.
- `profiles` — extends Supabase auth.users; id (UUID from auth), email, full_name, role
- `purchases` — id, user_id, indicator_id, stripe_session_id, created_at
- `subscriptions` — id, user_id, stripe_subscription_id, stripe_customer_id, status, current_period_end
- `license_keys` — id, user_id, indicator_id, key, created_at
- Why we use UUIDs for IDs (Supabase auth uses them)

**Teaching section:**
Schema design is about modeling your domain. We choose tables based on what we need to query and what relationships exist. `profiles` extends Supabase's built-in `auth.users`—we use a trigger to create a profile row when a user signs up. Foreign keys enforce referential integrity: you can't have a purchase without a valid user_id and indicator_id.

**Hands-on**: Document the schema in a `docs/schema.md` or SQL comments. Create the tables via Supabase SQL editor (we'll formalize as migrations next).

**Git checkpoint**: Commit "Document database schema"

### 8.3 — Migrations

**Concepts covered:**
- What migrations are (version-controlled schema changes)
- Supabase migrations: local `supabase/migrations/` or Dashboard SQL
- Idempotent migrations: `CREATE TABLE IF NOT EXISTS`
- Running migrations: `supabase db push` or running SQL in Dashboard
- Order matters: create tables before adding foreign keys

**Teaching section:**
Migrations let you evolve your database over time without losing data. Each migration is a forward-only change. In production, you run new migrations as you deploy. Idempotent scripts can be run multiple times safely—useful when you're still iterating.

**Hands-on**: Create migration files for `indicators`, `profiles`, `purchases`, `subscriptions`, `license_keys`. Include the trigger to auto-create profiles on signup.

**Git checkpoint**: Commit "Add database migrations"

### 8.4 — Server-Side Queries

**Concepts covered:**
- `+page.server.ts` load functions calling Supabase
- `supabase.from('indicators').select('*')` — basic query
- `.eq()`, `.single()`, `.order()` — query modifiers
- Row Level Security (RLS) — high-level: policies control who can read/write
- Typing Supabase responses with TypeScript
- Error handling: `error()` from SvelteKit when indicator not found

**Teaching section:**
Load functions run only on the server. They have access to environment variables and can safely use the Supabase service role client. RLS adds a second layer of security at the database—even if our app has a bug, the DB will reject unauthorized access. For now we'll use the service role which bypasses RLS; we'll add RLS policies when we introduce auth.

**Hands-on**: Convert `indicators/+page.ts` to `+page.server.ts`; fetch indicators from Supabase instead of local file. Convert `indicators/[slug]/+page.ts` to server load; fetch single indicator by slug.

**Git checkpoint**: Commit "Replace static data with Supabase queries"

### 8.5 — Migrating Indicator Data

**Concepts covered:**
- Seeding data: inserting existing indicator content into DB
- Script or manual insert from `indicators.ts`
- Removing `src/lib/data/indicators.ts` (or keeping as fallback during migration)
- Updating types to match DB columns
- Handling `testimonials` and `faq` — keep in lib for now or migrate (optional)

**Teaching section:**
Data migration is a one-time step. We take the structured data from our TypeScript file and insert it into the database. After this, the single source of truth is the database. This is a good moment to clean up any inconsistencies in the data (e.g., slug format, missing fields).

**Hands-on**: Write a seed script or use Supabase SQL editor to insert all indicators from `indicators.ts` into the `indicators` table. Remove or deprecate `indicators.ts`. Verify all indicator pages still work.

**Git checkpoint**: Commit "Migrate indicator data to database"

---

## Module 9: Authentication

**Goal**: Users can sign up, sign in, and sign out. Session is available in load functions and layouts.

### 9.1 — Supabase Auth Overview

**Concepts covered:**
- Email/password authentication flow
- OAuth (Google, GitHub) — optional
- Session: JWT stored in HTTP-only cookie
- `getUser()` — server-side session check
- `signInWithPassword`, `signUp`, `signOut` — client methods
- Supabase Auth UI vs custom forms (we use custom for learning)

**Teaching section:**
Authentication means proving who you are. Supabase handles the hard parts: password hashing, session tokens, and secure storage. The session is a JWT (JSON Web Token) that Supabase stores in an HTTP-only cookie—JavaScript cannot read it, which prevents XSS attacks from stealing the session. On the server, we call `getUser()` to validate the cookie and get the current user.

**Hands-on**: Read Supabase Auth docs. No code yet—understand the flow.

**Git checkpoint**: (Conceptual lesson—no commit)

### 9.2 — Auth UI — Sign Up and Sign In

**Concepts covered:**
- Creating `/login` and `/signup` routes
- Form with email, password; form actions
- `supabase.auth.signUp({ email, password })` — from server action
- `supabase.auth.signInWithPassword({ email, password })` — from server action
- Handling errors: invalid credentials, email not confirmed
- Redirect to `/dashboard` or `?redirectTo` on success
- Client vs server: we call Supabase from `+page.server.ts` actions using the request cookies

**Teaching section:**
Supabase Auth can be called from the client or server. For form actions, we use the server. We need to pass the request's cookies to Supabase so it can manage the session. We'll use `createServerClient` or the server-side `supabase.auth.getUser()` and `signInWithPassword` via a Supabase client that has access to the request.

**Hands-on**: Create `/login` and `/signup` pages with forms. Form actions call Supabase Auth. On success, redirect. Display validation errors (e.g., "Invalid email or password").

**Git checkpoint**: Commit "Add login and signup pages with Supabase Auth"

### 9.3 — Session in Layout

**Concepts covered:**
- `+layout.server.ts` — load runs for every child route
- `getUser()` from Supabase server client using `event.cookies`
- Returning `{ user }` from layout load
- `let { data } = $props()` in layout — `data.user` available to all pages
- Types: `User | null`

**Teaching section:**
The root layout load runs before any page. By loading the user there, we make it available to the entire app without fetching it on every page. The layout receives `event` which has `cookies`—Supabase reads the session cookie from there and validates it.

**Hands-on**: Create `+layout.server.ts` at root. Call `getUser()`. Return `{ user }`. Update `+layout.svelte` to receive `data` and pass `user` to Header for conditional rendering.

**Git checkpoint**: Commit "Add session to layout load"

### 9.4 — Auth UI in Header

**Concepts covered:**
- Conditional rendering: if `user` show email + Sign Out; else show Sign In / Sign Up links
- Sign Out: form action or button that calls `supabase.auth.signOut()`
- Redirect to home after logout
- Styling the auth links to match site design

**Teaching section:**
The header is the global navigation. Users need to see their login state and have an obvious way to sign out. We use a simple form with `method="post"` and an action that signs out and redirects—progressive enhancement, works without JS.

**Hands-on**: Update Header component. Show "Sign In" / "Sign Up" when logged out. Show user email and "Sign Out" when logged in. Implement logout action.

**Git checkpoint**: Commit "Add auth state to header"

### 9.5 — OAuth (Optional)

**Concepts covered:**
- Enabling Google/GitHub in Supabase dashboard
- Callback URL: `https://yourdomain.com/auth/callback`
- `signInWithOAuth({ provider: 'google' })` — redirects to Google
- Auth callback route: `auth/callback/+server.ts` — exchange code for session, redirect
- Creating profile on first OAuth sign-in (trigger or callback logic)

**Teaching section:**
OAuth lets users sign in with Google or GitHub—no password to remember. The flow: user clicks "Sign in with Google", we redirect to Google, user approves, Google redirects back to our callback URL with a code. We exchange the code for a session. Supabase handles most of this; we just need the callback route.

**Hands-on**: Enable Google OAuth in Supabase. Create callback route. Add "Sign in with Google" button to login page.

**Git checkpoint**: Commit "Add OAuth sign-in (optional)"

---

## Module 10: Protected Routes and Authorization

**Goal**: Unauthenticated users cannot access `/dashboard`. Admins can access `/admin`.

### 10.1 — Redirect to Login

**Concepts covered:**
- `redirect(302, '/login')` from `@sveltejs/kit`
- In load: if `!user`, throw `redirect()`
- Preserving intended destination: `?redirectTo=/dashboard`
- After login, redirect to `redirectTo` or `/dashboard`

**Teaching section:**
Protected routes must be enforced on the server. If we only hide the UI, a user could still navigate to `/dashboard` directly and see a broken page—or we'd fetch data and leak it. By redirecting in the load function, we never render the page or run its logic for unauthenticated users.

**Hands-on**: Create `(dashboard)/dashboard/+page.server.ts`. In load, check `user`. If null, `redirect(302, '/login?redirectTo=/dashboard')`. Update login action to redirect to `redirectTo` when present.

**Git checkpoint**: Commit "Protect dashboard route"

### 10.2 — Layout Group for Auth

**Concepts covered:**
- Layout groups: `(dashboard)` — parentheses = no URL segment
- `(dashboard)/+layout.server.ts` — shared load for all dashboard routes
- Single auth check in layout = all child routes protected
- Structure: `(dashboard)/dashboard/+page.svelte`, `(dashboard)/dashboard/purchases/+page.svelte`, etc.

**Teaching section:**
Layout groups let us organize routes without affecting URLs. `(dashboard)` is a group—everything inside shares a layout. We put the auth check in `(dashboard)/+layout.server.ts` so every dashboard page automatically requires login. Add new dashboard pages and they're protected for free.

**Hands-on**: Create layout group `(dashboard)`. Move auth check to `+layout.server.ts`. Add dashboard home at `(dashboard)/dashboard/+page.svelte`.

**Git checkpoint**: Commit "Use layout group for dashboard auth"

### 10.3 — Role-Based Access

**Concepts covered:**
- Storing role: `profiles.role` or `user.user_metadata.role`
- Values: `'user'` | `'admin'`
- Admin layout: `(admin)/+layout.server.ts` — check `user && profile.role === 'admin'`
- Redirect non-admins to `/dashboard` or home
- Seeding first admin: env var `ADMIN_EMAIL` or manual DB update

**Teaching section:**
Authorization answers "what can this user do?" Role-based access is simple: we store a role and check it. Admins get access to `/admin`. The first admin is a bootstrap problem—options: (a) set role manually in DB after first signup, (b) env var `ADMIN_EMAIL` that grants admin on first login, (c) invite-only flow. We'll use (a) for simplicity.

**Hands-on**: Add `role` to profiles. Create `(admin)/admin/+page.server.ts` with role check. Redirect non-admins. Document how to set first admin in DB.

**Git checkpoint**: Commit "Add role-based admin access"

### 10.4 — Protecting API Routes

**Concepts covered:**
- `+server.ts` handlers: GET, POST, etc.
- Getting user in API route: same `getUser()` from request cookies
- Returning 401 Unauthorized if no user
- Example: `GET /api/download/[indicatorId]` — must be logged in and have purchase

**Teaching section:**
API routes are just server code. They receive `event` with `cookies` and `request`. We use the same `getUser()` pattern. Anyone can call our API routes—we must always validate auth inside the handler. Never trust the client.

**Hands-on**: Create a simple protected API route (e.g., `GET /api/me` that returns user info). Verify it returns 401 when not logged in.

**Git checkpoint**: Commit "Protect API routes with auth check"

---

## Module 11: Stripe Payments

**Goal**: Users can purchase indicators (one-time) and subscribe (recurring). Webhooks update our database.

### 11.1 — Stripe Setup

**Concepts covered:**
- Stripe account, API keys (publishable vs secret)
- Products and Prices in Stripe Dashboard
- Create product "RSI Indicator" with one-time price
- Create product "All Indicators Subscription" with recurring price
- Webhook signing secret (we'll add endpoint later)
- `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `PUBLIC_STRIPE_PUBLISHABLE_KEY` in `.env`

**Teaching section:**
Stripe separates "Products" (what you sell) from "Prices" (how much, one-time or recurring). The publishable key goes in the client for Stripe.js; the secret key stays on the server. Webhooks let Stripe tell us when a payment succeeds—critical because the user might close the browser before our success page loads.

**Hands-on**: Create Stripe account. Add products and prices. Install `stripe` package. Add env vars. Create `$lib/server/stripe.ts` with server-side Stripe client.

**Git checkpoint**: Commit "Add Stripe and product setup"

### 11.2 — Checkout Session (One-Time)

**Concepts covered:**
- Stripe Checkout: hosted page, we redirect user to Stripe
- `stripe.checkout.sessions.create()` — line_items, success_url, cancel_url, mode: 'payment'
- `metadata` — pass `userId`, `indicatorId` for use in webhook
- Form action: create session, return redirect URL; or use `redirect` from action
- `pnpm add stripe`

**Teaching section:**
Checkout Session is Stripe's hosted payment page. We create a session with the product, prices, and URLs. Stripe handles the payment form, PCI compliance, and 3D Secure. We never see card numbers. After payment, Stripe redirects to our success_url.

**Hands-on**: Add "Buy Now" on indicator detail page. Form action creates Checkout Session with indicator's Stripe price ID. Redirect user to `session.url`. Add success_url and cancel_url pointing back to our site.

**Git checkpoint**: Commit "Add Stripe Checkout for one-time purchase"

### 11.3 — Success and Cancel URLs

**Concepts covered:**
- Success URL: `/dashboard?session_id={CHECKOUT_SESSION_ID}` or `/checkout/success`
- In success page load: retrieve session with `stripe.checkout.sessions.retrieve(session_id)`
- Verify `payment_status === 'paid'`
- Create `purchases` record in our DB (or rely on webhook—see next)
- Cancel URL: back to indicator page or cart
- Idempotency: what if user refreshes success page?

**Teaching section:**
The success page can read `session_id` from the URL and fetch the session from Stripe. We can create the purchase record here. But: users might close the browser before reaching the success page. So the canonical source of truth is the webhook. We can still create the purchase on the success page for immediate feedback, but the webhook is the backup that ensures we never miss a payment.

**Hands-on**: Create `/checkout/success` page. Read `session_id` from URL. Retrieve session. If paid, create purchase record (upsert for idempotency). Show confirmation. Handle cancel URL.

**Git checkpoint**: Commit "Handle Stripe checkout success and cancel"

### 11.4 — Subscriptions

**Concepts covered:**
- Checkout Session with `mode: 'subscription'` and recurring price
- Stripe Customer Portal: let users manage subscription (cancel, update card)
- `stripe.billingPortal.sessions.create()` — return URL, customer ID
- Storing `stripe_customer_id` in profiles or subscriptions table when first subscribing
- Customer Portal link in dashboard

**Teaching section:**
Subscriptions are recurring. Stripe creates a Subscription object. We store the subscription ID and status. The Customer Portal is Stripe's hosted page for "Manage subscription"—cancel, update payment method. We redirect users there from our dashboard.

**Hands-on**: Add subscription product/price in Stripe. Create Checkout for subscription. On success, store customer ID and subscription ID. Add "Manage subscription" button that opens Customer Portal.

**Git checkpoint**: Commit "Add subscription checkout and customer portal"

### 11.5 — Webhooks

**Concepts covered:**
- Webhook: Stripe sends POST to our URL when events occur
- Events: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`
- Verifying signature: `stripe.webhooks.constructEvent(body, signature, secret)`
- Idempotency: use `stripe_session_id` or `stripe_subscription_id` as unique key; skip if already processed
- Creating purchase record in `checkout.session.completed`
- Updating subscription status in `customer.subscription.*`
- Local testing: Stripe CLI `stripe listen --forward-to localhost:5173/api/webhooks/stripe`

**Teaching section:**
Webhooks are Stripe's way of saying "this payment completed" or "this subscription was canceled." They're more reliable than the success page. We must verify the signature—otherwise an attacker could fake webhook events. Idempotency means processing the same event twice is safe (we check "do we already have this purchase?").

**Hands-on**: Create `POST /api/webhooks/stripe/+server.ts`. Parse body, verify signature. Handle `checkout.session.completed`—create purchase. Handle `customer.subscription.updated` and `customer.subscription.deleted`—update subscriptions table. Test with Stripe CLI.

**Git checkpoint**: Commit "Add Stripe webhook handler"

---

## Module 12: Product Delivery

**Goal**: After purchase, users get access to downloads and license keys in the dashboard.

### 12.1 — License Key Generation

**Concepts covered:**
- Cryptographically secure random: `crypto.randomBytes(32).toString('hex')` or similar
- Format: `XXXX-XXXX-XXXX-XXXX` for readability (optional)
- Insert into `license_keys` table: user_id, indicator_id, key, created_at
- When to generate: on purchase (webhook or success page)
- Uniqueness: one key per user per indicator (or per purchase—document the choice)

**Teaching section:**
License keys let users unlock the product in their trading platform or app. We generate a unique key and store it. When they buy, we create the key. We could also generate on first download—either way, we need a deterministic rule so we don't create duplicates.

**Hands-on**: Create `generateLicenseKey()` in `$lib/server/licenses.ts`. In webhook (or success flow), after creating purchase, call it and insert into `license_keys`. Add unique constraint on (user_id, indicator_id) if one key per user per indicator.

**Git checkpoint**: Commit "Add license key generation"

### 12.2 — Gated Download Routes

**Concepts covered:**
- `GET /api/download/[indicatorId]/+server.ts`
- Verify user is logged in
- Verify user has purchase for this indicator (query `purchases` or `license_keys`)
- If not: return 403 Forbidden
- If yes: stream file from `static/` or Supabase Storage
- `Content-Disposition: attachment` for download
- Don't expose direct URLs to paid files in static folder

**Teaching section:**
Gated content means we check access before serving. We never put paid files in a publicly accessible path. The download route is a gate: it checks auth and purchase, then streams the file. If someone shares the URL, it won't work for them unless they're logged in and have purchased.

**Hands-on**: Place indicator files (e.g., `.tosc` or zip) in a server-only location or Supabase Storage. Create download API route. Verify purchase. Stream file. Add download button in dashboard that links to `/api/download/[id]`.

**Git checkpoint**: Commit "Add gated download route"

### 12.3 — Dashboard — My Purchases

**Concepts covered:**
- Load purchases for current user from `purchases` table (join indicators for name)
- Display as table or cards: indicator name, date, status, download button
- Link to Stripe receipt: `https://dashboard.stripe.com/receipts/...` (or use Stripe API to get receipt_url)
- Empty state: "You haven't purchased any indicators yet"

**Teaching section:**
The purchases list is the user's order history. We join purchases with indicators to show human-readable names. The download button points to our gated route. We keep the UI simple—date, product, action.

**Hands-on**: Create `(dashboard)/dashboard/purchases/+page.svelte` and `+page.server.ts`. Load user's purchases. Display list with download buttons.

**Git checkpoint**: Commit "Add purchases list to dashboard"

### 12.4 — Dashboard — License Keys

**Concepts covered:**
- Load license keys for current user
- Display: indicator name, key (masked with copy button)
- Copy to clipboard: `navigator.clipboard.writeText(key)`
- Optional: "Reveal" toggle to show full key
- Format keys for readability (e.g., `XXXX-XXXX-XXXX-XXXX`)

**Teaching section:**
Users need to copy their license key into their trading platform. We show it clearly with a copy button. Some products mask the key until "Reveal" is clicked—adds a small barrier against shoulder surfing. We'll keep it simple: show the key, make copy easy.

**Hands-on**: Create `(dashboard)/dashboard/licenses/+page.svelte`. Load user's license keys. Display with copy button. Style consistently with purchases.

**Git checkpoint**: Commit "Add license keys view to dashboard"

---

## Module 13: User Dashboard

**Goal**: Central hub for purchases, subscriptions, profile, and downloads.

### 13.1 — Dashboard Layout

**Concepts covered:**
- Sidebar navigation: Dashboard Home, Purchases, Licenses, Subscription, Profile
- Dashboard home: summary cards (purchases count, subscription status, quick links)
- Active link highlighting
- Responsive: collapse sidebar on mobile, hamburger if needed
- Consistent with site design system

**Teaching section:**
Dashboards need clear navigation. A sidebar groups related pages. The home page gives an overview—glanceable stats and shortcuts. We reuse our design tokens (colors, spacing) so the dashboard feels part of the same app.

**Hands-on**: Create `(dashboard)/dashboard/+layout.svelte` with sidebar. Add Dashboard Home at `+page.svelte` with summary cards.

**Git checkpoint**: Commit "Add dashboard layout and home"

### 13.2 — Purchases List

**Concepts covered:**
- Already built in 12.3—refine if needed
- Add: link to Stripe receipt when available
- Status badge: Completed, Refunded (if we track that)
- Sort by date descending

**Teaching section:**
(Refinement of prior lesson)

**Hands-on**: Polish purchases list. Add receipt link. Ensure sorting.

**Git checkpoint**: Commit "Polish purchases list"

### 13.3 — Subscription Status

**Concepts covered:**
- Load current subscription for user from `subscriptions` table
- Display: plan name, status (active/canceled/past_due), current period end
- "Manage subscription" button → Stripe Customer Portal
- If no subscription: "Upgrade to get all indicators" CTA

**Teaching section:**
Subscription status reduces support requests. Users can see when they're charged next and manage their subscription without emailing us. The Customer Portal handles cancel, update card, etc.

**Hands-on**: Create `(dashboard)/dashboard/subscription/+page.svelte`. Load subscription. Show status. Add Customer Portal link.

**Git checkpoint**: Commit "Add subscription status page"

### 13.4 — Profile Editing

**Concepts covered:**
- Form: full_name, email (read-only or editable depending on Supabase config)
- Form action: `supabase.from('profiles').update().eq('id', user.id)`
- Or use Supabase Auth `updateUser` for email change (sends verification)
- Success message, validation
- Password change: separate form, Supabase `updateUser({ password })`

**Teaching section:**
Profile editing lets users fix typos and update contact info. Email changes often require re-verification. Password change is sensitive—we might add "Current password" check for extra security. For now, a simple update is enough.

**Hands-on**: Create `(dashboard)/dashboard/profile/+page.svelte`. Form for name. Form action updates profile. Optionally add password change form.

**Git checkpoint**: Commit "Add profile editing"

---

## Module 14: Admin Dashboard

**Goal**: Billy (or admin) can see sales, subscribers, and manage content.

### 14.1 — Admin Layout and Guard

**Concepts covered:**
- `(admin)/admin/+layout.server.ts` — role check, redirect if not admin
- Admin layout: different sidebar (Sales, Subscribers, Indicators)
- Link to admin from main nav (visible only to admins)
- Breadcrumb: Admin / Sales

**Teaching section:**
The admin area is a separate concern. We use the same layout group pattern. Only users with `role === 'admin'` can access it. We don't hide the link from non-admins in the DOM—we just don't show it. But the real guard is the layout load.

**Hands-on**: Create `(admin)/admin/+layout.svelte` and `+layout.server.ts`. Role check. Admin sidebar. Add admin link to Header (conditionally for admins).

**Git checkpoint**: Commit "Add admin layout and guard"

### 14.2 — Sales Overview

**Concepts covered:**
- Aggregate purchases: count, total revenue (from Stripe or our DB)
- Query: `select count(*), sum(amount) from purchases` — if we store amount
- Or: fetch from Stripe API for accurate revenue
- Simple table: recent purchases (user email, indicator, date, amount)
- Optional: chart with Chart.js or similar (keep it simple)

**Teaching section:**
Sales overview answers "how are we doing?" We can compute from our DB if we store amounts, or pull from Stripe for accuracy. A simple table of recent sales is most useful. Fancy charts are optional.

**Hands-on**: Create `(admin)/admin/sales/+page.svelte`. Load recent purchases. Display table. Add aggregate stats (total purchases, revenue if available).

**Git checkpoint**: Commit "Add admin sales overview"

### 14.3 — Subscriber Management

**Concepts covered:**
- List users with active subscriptions from `subscriptions` table
- Columns: email, plan, status, current period end
- Filter: active, canceled, past_due
- Read-only for now (actual cancellation happens in Stripe)

**Teaching section:**
Subscriber management is mostly viewing. Cancellations go through Stripe. We might add "Send email" or "Revoke access" actions later. For now, a clear list of who's subscribed is enough.

**Hands-on**: Create `(admin)/admin/subscribers/+page.svelte`. Load subscriptions with user email (join profiles). Display table with filters.

**Git checkpoint**: Commit "Add admin subscriber list"

### 14.4 — Indicator Management (Optional)

**Concepts covered:**
- CRUD for indicators: list, add, edit, (soft) delete
- Form to create indicator: name, slug, description, Stripe price ID
- Edit: load indicator, pre-fill form, update
- Validation: slug unique, required fields
- Consider Supabase Studio for quick edits vs full UI

**Teaching section:**
Building an admin UI for content is optional—many teams use Supabase Studio or Airtable for simple CRUD. If we build it, we learn form patterns and validation. It also makes the product feel complete.

**Hands-on**: Create `(admin)/admin/indicators/+page.svelte` (list) and `+page.svelte` for add/edit. Form actions for create and update. Or document "use Supabase Studio for now."

**Git checkpoint**: Commit "Add indicator management (optional)"

---

## Module 15: Email Notifications

**Goal**: Transactional emails for signup, purchase confirmation, subscription events.

### 15.1 — Email Provider Setup

**Concepts covered:**
- Resend or Postmark: create account, get API key
- Verify domain (add DNS records)
- `RESEND_API_KEY` or `POSTMARK_API_KEY` in `.env`
- Install SDK: `@resend/node` or `postmark`
- Test: send one email from server route to verify

**Teaching section:**
Transactional email is different from marketing (Mailchimp). We send receipts, password resets, notifications. Resend and Postmark are built for this—simple API, good deliverability. Domain verification tells recipient servers we're legitimate.

**Hands-on**: Sign up for Resend. Verify domain. Add API key. Create `$lib/server/email.ts` with `sendEmail(to, subject, html)`. Test send.

**Git checkpoint**: Commit "Add email provider and send utility"

### 15.2 — Email Templates

**Concepts covered:**
- HTML email: inline CSS (many clients ignore external styles)
- Template: `{{name}}`, `{{purchaseId}}` placeholders
- Simple layout: header, body, footer
- Files: `$lib/email/templates/purchase-confirmation.html` or TS function that returns HTML string
- Escaping: avoid XSS if we ever put user content in email

**Teaching section:**
Email HTML is a subset of web HTML. We use tables for layout (old but reliable). Inline CSS. Templates with placeholders let us reuse structure. Keep it simple—text and a few styled sections.

**Hands-on**: Create `purchase-confirmation` template. Placeholders: `{{userName}}`, `{{indicatorName}}`, `{{licenseKey}}`. Function `renderPurchaseConfirmation(data)` returns HTML string.

**Git checkpoint**: Commit "Add email templates"

### 15.3 — Sending from Server

**Concepts covered:**
- Call `sendEmail()` from form actions, load (rare), or webhook handlers
- When to send: after signup (Supabase hook or our callback), after purchase (webhook), subscription canceled
- Async: we don't need to wait for email to finish before responding
- Log failures: email can fail; log and optionally retry
- `await sendEmail(...)` in webhook—or fire-and-forget with `sendEmail().catch(log)`

**Teaching section:**
We send email from the server because we have the API key there. The right moment: right after the triggering event. For purchases, that's the webhook. We await the send so if it fails we can log it. In production, you might use a queue (e.g., Inngest, Trigger.dev) for retries.

**Hands-on**: In Stripe webhook, after creating purchase, call `sendEmail()` with purchase confirmation template. Pass user email, indicator name, license key.

**Git checkpoint**: Commit "Send purchase confirmation email from webhook"

### 15.4 — Purchase Confirmation Email

**Concepts covered:**
- Content: "Thanks for your purchase. Here's your license key: XXXX-XXXX..."
- Link to dashboard
- Attach receipt if Stripe provides URL
- Test with Stripe CLI trigger or test purchase
- Check spam folder, inbox—deliverability tips

**Teaching section:**
The purchase email is the receipt. Users expect it. Include the license key so they have it even if they close the browser. A link to the dashboard is helpful. Keep the subject line clear: "Your [Indicator Name] license key".

**Hands-on**: Finalize purchase confirmation email. Test end-to-end. Document how to test (Stripe test mode, test card numbers).

**Git checkpoint**: Commit "Complete purchase confirmation email"

---

## Module 16: SvelteKit Animations and UX

**Goal**: Page transitions and micro-interactions that make the app feel polished.

### 16.1 — View Transitions API

**Concepts covered:**
- `onNavigate` from `$app/navigation` — fires before navigation
- `document.startViewTransition()` — browser API (Chrome, Edge)
- Wrapping navigation: `onNavigate` returns a promise; inside callback, `startViewTransition` then resolve when `navigation.complete`
- Fallback: if `!document.startViewTransition`, resolve immediately (Safari, Firefox)
- Crossfade effect out of the box

**Teaching section:**
The View Transitions API captures the old page, navigates to the new one, captures it, then animates between the two snapshots. It's built into the browser. SvelteKit's `onNavigate` gives us the right hook—we delay navigation completion until our transition finishes. Unsupported browsers just get instant navigation.

**Hands-on**: Add to root `+layout.svelte`: `onNavigate` with `startViewTransition`. Test navigation between pages—see crossfade.

**Git checkpoint**: Commit "Add view transitions"

### 16.2 — Custom Transition CSS

**Concepts covered:**
- `::view-transition-old(root)` — old page snapshot
- `::view-transition-new(root)` — new page snapshot
- Animate: `@keyframes`, `animation` on these pseudo-elements
- Example: fade out old, fade in new (or slide, scale)
- `view-transition-name` on specific elements for named transitions

**Teaching section:**
The browser creates pseudo-elements for the old and new views. We style them with CSS. By default it's a crossfade. We can customize: slide left, fade with different durations, etc. Named transitions let us animate specific elements (e.g., a shared image).

**Hands-on**: Add global CSS for `::view-transition-old(root)` and `::view-transition-new(root)` with custom keyframes. Try slide or fade with 300ms duration.

**Git checkpoint**: Commit "Customize view transition animations"

### 16.3 — view-transition-name for Shared Elements

**Concepts covered:**
- `view-transition-name: indicator-hero` on both list card image and detail hero image
- Browser matches elements by name and animates between them
- "Hero" transition: image appears to morph from list to detail
- Only one element per name per page

**Teaching section:**
Shared element transitions make navigation feel fluid—the indicator image on the list view "becomes" the hero on the detail page. We give both elements the same `view-transition-name`. The browser interpolates position and size. It's a premium UX touch.

**Hands-on**: On indicator list card and detail page hero image, add `view-transition-name: indicator-{slug}`. Navigate between list and detail—see morph effect (in supported browsers).

**Git checkpoint**: Commit "Add shared element transition for indicator images"

### 16.4 — prefers-reduced-motion

**Concepts covered:**
- `@media (prefers-reduced-motion: reduce)` — user preference
- Disable or simplify animations for users who prefer reduced motion
- In our transition CSS: if reduced, use `animation: none` or very short duration
- Accessibility: some users get motion sickness; respect the preference

**Teaching section:**
Not everyone likes animations. Some users have vestibular disorders or simply prefer less motion. The `prefers-reduced-motion` media query exposes this preference. We check it and either skip animations or make them minimal. It's an accessibility best practice.

**Hands-on**: Wrap transition animations in `@media (prefers-reduced-motion: no-preference)`. For `reduce`, set `animation: none` or 0.01s duration. Test in OS settings (Reduce motion).

**Git checkpoint**: Commit "Respect prefers-reduced-motion"

---

## Module 17: Remote Functions (Advanced)

**Goal**: Understand SvelteKit's experimental remote functions as an alternative to load + fetch.

### 17.1 — What Are Remote Functions?

**Concepts covered:**
- Remote functions: server functions callable from client like regular functions
- Type-safe: arguments and return types flow through
- Under the hood: SvelteKit generates HTTP endpoints and fetch wrappers
- Experimental: `experimental: { remoteFunctions: true }` in svelte.config.js
- Limitation: does not work with static adapter (need Node/Serverless)

**Teaching section:**
Remote functions are a new paradigm in SvelteKit. Instead of `load` + `fetch`, you write `async function getUserPurchases(userId: string)` in a `.remote.ts` file and call it from a component. SvelteKit compiles it to an API route and a client-side stub. It feels like calling a local function. It's experimental—APIs may change. Use for new projects or learning; for production, evaluate stability.

**Hands-on**: Read SvelteKit remote functions docs. No code yet.

**Git checkpoint**: (Conceptual—no commit)

### 17.2 — Setting Up Remote Functions

**Concepts covered:**
- `svelte.config.js`: `kit: { experimental: { remoteFunctions: true } }`
- File location: `$lib/*.remote.ts` or `$lib/server/*.remote.ts` (check docs for exact paths)
- Export a function: `export async function getIndicators() { ... }`
- Client import: `import { getIndicators } from '$lib/indicators.remote'`
- Call: `const data = await getIndicators()` — runs on server, returns to client

**Teaching section:**
Setup is minimal. Enable the flag, create a `.remote.ts` file, export async functions. The client import looks like a normal import but SvelteKit swaps it for a fetch call. The function runs on the server with access to cookies, env, database.

**Hands-on**: Enable remote functions. Create `$lib/indicators.remote.ts` with `getIndicators()`. Call it from a page. Verify data loads.

**Git checkpoint**: Commit "Add remote functions setup"

### 17.3 — Query, Form, Command

**Concepts covered:**
- Query: read data, deduplicated and batched
- Form: handles form submission, progressive enhancement
- Command: mutations outside forms (e.g., button click)
- Example: `getUserPurchases(userId)` as query; `revokeLicense(keyId)` as command
- When to use which: query for fetches, form for forms, command for ad-hoc actions

**Teaching section:**
Remote functions come in flavors. Query optimizes for reads—deduplication and batching. Form integrates with SvelteKit's form actions. Command is for anything else—deleting, toggling, etc. The semantics help the compiler optimize.

**Hands-on**: Create `getUserPurchases` as a query remote function. Create `copyLicenseKey` or similar as a command. Use both in dashboard.

**Git checkpoint**: Commit "Add query and command remote functions"

### 17.4 — Validation with Zod

**Concepts covered:**
- Remote functions are public endpoints—validate all inputs
- Zod: `z.object({ userId: z.string().uuid() })`
- Validate at top of function: `const parsed = schema.parse(input)`
- Return 400 or throw with validation errors
- Never trust client—validate on server

**Teaching section:**
Anything callable from the client can be called by an attacker. We must validate inputs. Zod gives us declarative schemas and clear error messages. Validate at the entry point of every remote function.

**Hands-on**: Add Zod to `getUserPurchases`. Validate `userId` is UUID. Add validation to any remote function that takes user input.

**Git checkpoint**: Commit "Add Zod validation to remote functions"

---

## Appendix: Updated Project File Tree (Intermediate)

```
trading-indicators-site/
├── src/
│   ├── app.html
│   ├── app.css
│   ├── lib/
│   │   ├── server/
│   │   │   ├── supabase.ts
│   │   │   ├── stripe.ts
│   │   │   ├── email.ts
│   │   │   └── licenses.ts
│   │   ├── email/
│   │   │   └── templates/
│   │   │       └── purchase-confirmation.ts
│   │   ├── types/
│   │   │   └── index.ts
│   │   ├── data/
│   │   │   ├── testimonials.ts
│   │   │   ├── faq.ts
│   │   │   └── site-config.ts
│   │   ├── components/
│   │   │   └── (existing + auth components)
│   │   └── utils/
│   │       ├── animations.ts
│   │       └── validation.ts
│   └── routes/
│       ├── +layout.svelte
│       ├── +layout.server.ts
│       ├── +page.svelte
│       ├── +error.svelte
│       ├── login/
│       │   ├── +page.svelte
│       │   └── +page.server.ts
│       ├── signup/
│       │   ├── +page.svelte
│       │   └── +page.server.ts
│       ├── auth/
│       │   └── callback/
│       │       └── +server.ts
│       ├── checkout/
│       │   └── success/
│       │       ├── +page.svelte
│       │       └── +page.server.ts
│       ├── (dashboard)/
│       │   ├── +layout.svelte
│       │   ├── +layout.server.ts
│       │   └── dashboard/
│       │       ├── +page.svelte
│       │       ├── purchases/
│       │       │   ├── +page.svelte
│       │       │   └── +page.server.ts
│       │       ├── licenses/
│       │       │   ├── +page.svelte
│       │       │   └── +page.server.ts
│       │       ├── subscription/
│       │       │   ├── +page.svelte
│       │       │   └── +page.server.ts
│       │       └── profile/
│       │           ├── +page.svelte
│       │           └── +page.server.ts
│       ├── (admin)/
│       │   ├── +layout.svelte
│       │   ├── +layout.server.ts
│       │   └── admin/
│       │       ├── +page.svelte
│       │       ├── sales/
│       │       │   └── +page.svelte
│       │       ├── subscribers/
│       │       │   └── +page.svelte
│       │       └── indicators/
│       │           └── +page.svelte
│       ├── about/
│       ├── contact/
│       ├── indicators/
│       │   ├── +page.svelte
│       │   ├── +page.server.ts
│       │   └── [slug]/
│       │       ├── +page.svelte
│       │       └── +page.server.ts
│       ├── api/
│       │   ├── newsletter/
│       │   │   └── +server.ts
│       │   ├── webhooks/
│       │   │   └── stripe/
│       │   │       └── +server.ts
│       │   └── download/
│       │       └── [indicatorId]/
│       │           └── +server.ts
│       ├── sitemap.xml/
│       └── robots.txt/
├── supabase/
│   └── migrations/
├── .env
├── .env.example
└── (rest unchanged)
```

---

## Appendix: Environment Variables Checklist

```
# Supabase
PUBLIC_SUPABASE_URL=https://xxx.supabase.co
PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...

# Stripe
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...

# Email (Resend)
RESEND_API_KEY=re_...

# Optional
ADMIN_EMAIL=admin@example.com  # First admin seed
```

---

## Appendix: Stripe Webhook Events

| Event | When | What to do |
|-------|------|------------|
| `checkout.session.completed` | Payment or subscription created | Create purchase record; generate license key; send email |
| `customer.subscription.updated` | Plan changed, renewed, or payment failed | Update `subscriptions` table |
| `customer.subscription.deleted` | Subscription canceled | Update status to canceled |
| `invoice.paid` | Recurring payment succeeded | Optional: extend access, send receipt |
| `invoice.payment_failed` | Recurring payment failed | Optional: notify user, retry logic |

---

## Appendix: Supabase RLS Policies (Overview)

Once auth is in place, add RLS to protect data:

- **profiles**: Users can read/update their own row (`auth.uid() = id`)
- **purchases**: Users can read their own (`user_id = auth.uid()`); insert only via server (service role bypasses RLS) or with policy allowing insert when `user_id = auth.uid()`
- **license_keys**: Users can read their own
- **subscriptions**: Users can read their own
- **indicators**: Public read (anyone can see products)
- **admin tables**: Admin-only policies (e.g., `profiles.role = 'admin'`)

Teaching RLS in depth can be a bonus lesson or left for students to explore.
