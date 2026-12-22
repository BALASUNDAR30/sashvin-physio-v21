<<<<<<< HEAD
# Sashvin Physio — Next.js

Full-stack rewrite of the PHP site (`../sashvin_physio`).

| Layer | PHP (before) | Now |
|---|---|---|
| Framework | hand-rolled `include` templates | **Next.js 15 (App Router) + React 19** |
| Language | PHP 8 | **TypeScript** |
| Content | `data/site-data.php`, `config/clinic.php` | typed modules in `src/data/` |
| Database | MySQL via PDO | **Prisma** (SQLite by default) |
| Forms API | `api/book.php` | `src/app/api/book/route.ts` (same JSON contract) |
| Admin | session + CSRF token + `dashboard.php` | signed JWT cookie, **Server Actions**, middleware gate |
| Validation | hand-written | **zod** + the same rules/messages |
| Frontend JS | `app.js`, inline scripts | React components (booking modal, carousel, review filter) |
| Styling | `style.css` | **same CSS, unchanged** (pixel-identical output) |
| Images | raw `<img>` (2 MB PNGs) | `next/image` — resized, WebP/AVIF, lazy |
| SEO | `sitemap.php`, `<title>` per page | `app/sitemap.ts`, `metadata` API, canonical URLs, same trailing-slash URLs |

## Run it

```bash
npm install
cp .env.example .env          # then set AUTH_SECRET:  openssl rand -base64 32
npx prisma db push            # creates the database
npm run dev                   # http://localhost:3000
```

Production: `npm run build && npm start`.

First visit to `/admin/login/` shows the one-time **Initial Admin Setup** form (same as before).

## Where things live

```
src/app/(site)/…        public pages (home, about, services, conditions, contact, …)
src/app/api/book/       appointment + enquiry endpoint
src/app/admin/          login + dashboard (+ actions.ts = server actions)
src/components/         BookingProvider (modal state machine), SiteHeader/Footer, forms, carousel…
src/data/               clinic.ts, services.ts, conditions.ts, reviews.ts   ← edit content here
src/lib/                db, auth, booking validation, rate limiting
prisma/schema.prisma    Admin, Appointment, Enquiry (original table names via @@map)
```

* **Edit clinic details** (phone, hours, address): `src/data/clinic.ts`.
* **Add real Google reviews**: `src/data/reviews.ts` (kept empty on purpose, as before).
* **Add certificate scans**: put files in `public/images/certificates/`, set `image` in `src/app/(site)/about-us/page.tsx`.
* **New images**: drop in `public/images/` then `npm run images:sizes` (needs Pillow) to refresh `src/data/image-sizes.json`.

## Database

SQLite is the zero-setup default. For production use Postgres or MySQL: change `provider` in
`prisma/schema.prisma`, set `DATABASE_URL`, run `npx prisma db push`.

**Migrating existing data:** export `admins`, `appointments`, `enquiries` from MySQL and insert into the new DB.
Admin password hashes from PHP's `password_hash()` (`$2y$…`) work as-is with `bcryptjs` (verified), so admins keep their passwords.
(Not run against your real data — test the import on a copy first.)

## Deployment notes

* The in-memory rate limiter (`src/lib/rate-limit.ts`) is per server instance. On serverless / multiple
  instances, swap it for Redis/Upstash.
* SQLite needs a persistent disk (VPS, Fly volume, Railway volume). On Vercel use Postgres (Neon/Supabase).
* Set `AUTH_SECRET` and `SITE_URL` in the host's environment.
* Old URLs `/admin/login.php`, `/admin/dashboard.php`, `/index.php` redirect (301) to the new routes.

## Deploy checklist

1. **Environment variables** (set in the host, never commit `.env`):
   - `DATABASE_URL` — SQLite file path on a persistent disk, or a Postgres/MySQL URL.
   - `AUTH_SECRET` — 16+ random characters (`openssl rand -base64 32`).
   - `SITE_URL` — the public origin, e.g. `https://yourdomain.com` (used for canonical URLs, sitemap and structured data).
2. **Build / start**: `npm ci && npm run build` (runs `prisma generate` first), then `npm start`.
3. **Create the database tables** once per environment: `npx prisma db push`.
4. **Create the admin account**: open `/admin/login/` and complete the one-time *Initial Admin Setup* form.
   Do not seed demo credentials in production.
5. **Pick a host that fits the database**: SQLite needs a persistent disk (VPS, Fly/Railway volume).
   On Vercel or other serverless hosts, switch `provider` in `prisma/schema.prisma` to Postgres first.
6. Submit `https://yourdomain.com/sitemap.xml` to Google Search Console.
=======
# sashvin-physio-v2
>>>>>>> f283775a95bfe59818331976cbddf7d84d9930d5
