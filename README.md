# Portfolio — "Field Notes"

A personal developer portfolio with a built-in admin. Every piece of public content (profile, projects, experience, blog, skills, education, certifications) is edited at `/admin` and stored in MongoDB.

**Stack:** Next.js 16 (App Router, Cache Components) · TypeScript (strict) · Tailwind CSS 4 · MongoDB + Mongoose · Motion · Lucide · Zod · Vercel

---

## Quick start (local)

```bash
cp .env.example .env.local          # then fill in the values (see below)
docker run -d --name portfolio-mongo -p 27017:27017 mongo:8   # or use an Atlas URI
npm install
npm run seed                        # creates the admin + placeholder content
npm run dev                         # http://localhost:3000  ·  admin at /admin
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / server (needs the database reachable at build time) |
| `npm run lint` · `npm run typecheck` | ESLint · `tsc --noEmit` |
| `npm run seed` | Creates/updates the admin from `ADMIN_EMAIL`/`ADMIN_PASSWORD`; adds placeholder content **only if no profile exists** |
| `npm run seed -- --admin-only` | Only (re)sets the admin account, e.g. to change the password |

### Environment variables

| Name | Required | Notes |
| --- | --- | --- |
| `MONGODB_URI` | yes | Atlas or local connection string |
| `AUTH_SECRET` | yes | ≥ 32 random chars: `openssl rand -base64 48` |
| `NEXT_PUBLIC_SITE_URL` | yes | Your primary domain, e.g. `https://yourname.com.np`. Drives canonical URLs, sitemap, Open Graph |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | for seeding | Password ≥ 12 chars. Only read by `npm run seed` |
| `BLOB_READ_WRITE_TOKEN` | for uploads in production | Set automatically when you add Vercel Blob storage |
| `ALLOW_INDEXING` | only off-Vercel | Set `true` on the production host if not deploying to Vercel |

Variables are validated in `src/config/env.schema.ts`. If one is missing or malformed, the build fails with a list of what to fix. A server started with bad values logs the same list and answers every request with a 500. To add a variable:

1. Add it to `.env.example` (with a comment, never a real value) and to your own `.env.local`.
2. Add its rule to `serverEnvSchema`.
3. Read it as `env.NAME` from `@/config/env`. That module is server-only, so secrets can't reach the browser.

### Fetching data

| Where | Use |
| --- | --- |
| Server components | `src/services/*` (direct database access, cached) |
| Forms and mutations | `src/actions/*` (server actions) |
| Browser calls to `/api` | `src/lib/api/*`, built on the shared axios client in `client.ts` |

### Workflow

Work on a branch (`feat/…`, `fix/…`) and open a pull request into `main`. GitHub Actions runs lint, type-check and a production build against a temporary database.

---

## Deploying to Vercel with a `.com.np` domain

1. **Database:** create a MongoDB Atlas cluster. Under *Network Access* allow Vercel (Atlas's Vercel integration, or `0.0.0.0/0` with a strong DB password).
2. **Import the repo** in Vercel. Add `MONGODB_URI`, `AUTH_SECRET`, `NEXT_PUBLIC_SITE_URL=https://yourname.com.np`.
3. **Storage → Blob → Create** and connect it to the project (adds `BLOB_READ_WRITE_TOKEN`).
4. **Seed once** from your machine against the production DB:
   `MONGODB_URI="<atlas-uri>" ADMIN_EMAIL=… ADMIN_PASSWORD=… npx tsx scripts/seed.ts`
5. **Domain:** Vercel → *Settings → Domains* → add `yourname.com.np` and `www.yourname.com.np`, set `www` to redirect to the apex (or the reverse; just match `NEXT_PUBLIC_SITE_URL`). Then add the DNS records Vercel shows you at your `.com.np` DNS host (`A 76.76.21.21` for the apex, `CNAME cname.vercel-dns.com` for `www`).
   - `.com.np` domains are registered free through Mercantile (register.com.np) and point to nameservers you choose, so set the records wherever that domain's DNS is hosted (e.g. Cloudflare), or point its nameservers at Vercel's.
6. **Search Console:** after DNS resolves, add the domain property and submit `https://yourname.com.np/sitemap.xml`.

**Indexing safety:** only `VERCEL_ENV=production` is indexable. Preview and development deployments send `X-Robots-Tag: noindex`, `<meta name="robots" content="noindex">`, and a `Disallow: /` robots.txt. Canonical URLs always point at `NEXT_PUBLIC_SITE_URL`, never at `*.vercel.app`.

---

## Editing content

Everything at `/admin`:

- **Profile:** name, designation, headline, intro, avatar, availability, contact details, social links, the home-page "How I work" text and principles, every About-page section, SEO defaults.
- **Projects:** full case studies (overview, problem, solution, role, features, challenges, results), thumbnail/hero/gallery images, technologies, live/source links, publish & feature toggles, SEO overrides.
- **Blog:** Markdown editor (GFM, tables, syntax-highlighted code), draft/publish, featured, category, tags, cover image, SEO overrides. The table of contents is built from `##`/`###` headings. Raw HTML is stripped on render.
- **Experience · Skills · Education · Certifications · Categories · Messages.**

Seeded placeholder copy is wrapped in `[brackets]` so it's easy to spot. Empty About sections and empty home sections are hidden automatically.

Saving in the admin refreshes only the affected cached pages (`updateTag`), so changes are live immediately.

---

## Architecture

```
src/
  app/
    (public)/              home, about, projects/[slug], experience, blog/[slug], contact
    admin/                 login + (dashboard)/… (all CRUD screens)
    api/admin/upload/      authenticated image upload → Vercel Blob
    sitemap.ts robots.ts opengraph-image.tsx icon.svg not-found.tsx
  actions/                 server actions (contact + admin/*), each re-checks the session
  components/              layout · sections · projects · blog · forms · admin · ui · seo
  config/                  validated environment variables, indexing rule
  instrumentation.ts       checks the environment at server startup
  lib/                     api (axios client), db, auth/session, rate-limit, markdown, seo (metadata + JSON-LD), validations (Zod)
  models/                  Mongoose schemas (Admin, Profile, Project, Experience, Blog, Category,
                           ContactMessage, Skill, Education, Certification, RateLimit)
  services/                data access. Public readers use `use cache` + tags; admin readers are uncached
  proxy.ts                 request gate for /admin and /api/admin
scripts/seed.ts
```

**Rendering:** public pages are prerendered (static HTML) and revalidated on demand when the admin saves. Project and post pages are generated for every published slug at build time; new slugs render on first request. Unknown slugs return a real `404`.

**Security:**
- bcrypt (cost 12) password hashes.
- HS256-signed session JWT in an `httpOnly`, `SameSite=Strict`, `Secure` (prod) cookie with an 8 h lifetime.
- `proxy.ts` gate, plus a session and database check in every admin page, action and route.
- Server Actions get Next's built-in Origin check. The upload route adds its own same-origin check.
- Zod validation on every input. Uploads are restricted by type (no SVG) and limited to 5 MB.
- Login is rate-limited per IP (10 per 15 min) and per email (5 per 15 min). The contact form is limited to 5 per hour per hashed IP.
- The contact form also has a honeypot field and a minimum fill time.
- Raw IPs are never stored. Markdown is sanitized. Security headers are set and admin pages are `noindex`.

**SEO:**
- Metadata API on every page: canonical URL, Open Graph and Twitter tags, and a generated default social image.
- One JSON-LD `@graph` per page:
  - home: `WebSite` + `Person`
  - about: `ProfilePage` → `Person`
  - posts: `BlogPosting`
  - projects: `CreativeWork`, or `SoftwareApplication` for project type "application"
  - every inner page: `BreadcrumbList`
- Dynamic `sitemap.xml` and environment-aware `robots.txt`.

**Design tokens** live in `src/app/globals.css`: colours (light and dark), fluid display sizes, and keyframes. Fonts are Newsreader (display), Geist (UI) and Geist Mono (annotations), all self-hosted via `next/font`.
