<p align="center">
  <img src="portfolio/public/user.png" alt="Azizbek Aslanov" width="72" />
</p>

<h1 align="center">oaziz.cc</h1>

<p align="center">
  <a href="https://github.com/itsaslanov/portfolio/actions/workflows/ci.yml"><img src="https://github.com/itsaslanov/portfolio/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <img src="https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/Supabase-3FCF8E?logo=supabase&logoColor=white" alt="Supabase" />
</p>

<p align="center">
  Personal portfolio of Azizbek Aslanov: full-stack developer and product designer.<br />
  <a href="https://oaziz.cc"><strong>oaziz.cc</strong></a>
</p>

---

## About this project

This is more than a static landing page. It's a small full-stack app: the public site reads all of its content from a Postgres database, and a private admin dashboard lets me edit projects, experience, profile text and social links without touching code.

I designed it, built it and deployed it myself.

## Highlights

- **Bilingual (English / 한국어).** Every piece of content is stored per locale, and visitors switch languages with one click.
- **Light and dark themes.** Follows the system setting on first visit, remembers the visitor's choice after that, and applies it before first paint so the page never flashes.
- **Content from a database.** Projects, experience, profile text, the resume and social links all come from Supabase (Postgres), not from hard-coded files.
- **Private admin dashboard.** `/admin` has editors for projects, experience, and profile and links, protected by Supabase Auth plus an admin-only database check on every API route.
- **Drag-to-reorder.** Projects, experience and social links are reordered by dragging (or with the arrow keys) and the order is saved to the database.
- **Project details in a shareable modal.** Each project opens in a detail view with its role, year, status, stack and write-up. The URL updates to `?project=<slug>`, so a project can be linked to directly.
- **Screenshots and 3D covers.** The admin can capture desktop and mobile screenshots of a live site (via Microlink) and turn them into a 3D cover image with a Three.js studio, or upload images by hand.
- **Uploads through the API.** Project images and the resume PDF are sent to authenticated API routes, which check them and store them in Supabase Storage.
- **Motion.** An intro loader, a top progress bar, Framer Motion transitions and a back-to-top button. The hero, loaders and navigation tone their motion down when the visitor asks for reduced motion.
- **Secure by default.** Row Level Security on every table: visitors can read only published content, and only the admin can write.

## Tech stack

| Layer      | Tools                                                                  |
| ---------- | ---------------------------------------------------------------------- |
| Frontend   | Next.js 16 (App Router), React 19, Tailwind CSS v4, Framer Motion      |
| Backend    | Next.js Route Handlers (public data API and authenticated admin API)   |
| Data       | Supabase: Postgres, Auth, Storage, Row Level Security                  |
| Admin      | Three.js (3D project covers), Microlink (website screenshots)          |
| Testing    | Vitest                                                                 |
| CI / CD    | GitHub Actions runs the tests; Netlify builds and deploys `main`       |
| Design     | Figma                                                                  |

## Project structure

```
portfolio/
├── app/
│   ├── page.js              # Public portfolio page
│   ├── components/          # Hero, work, experience, nav, footer...
│   ├── admin/               # Dashboard: works, experiences, profile & links
│   ├── login/               # Admin sign-in
│   ├── api/
│   │   ├── public-data/     # Published content for the site
│   │   └── admin/           # Authenticated CRUD, uploads, screenshots
│   ├── context/             # Language, loader and portfolio data providers
│   ├── hooks/
│   └── utils/               # Pure helpers, each with a unit test
├── lib/supabase/            # Browser and server Supabase clients
└── supabase/                # SQL schema, seed data and migrations
```

## Run it locally

```bash
cd portfolio
npm install
npm run dev
```

Then open <http://localhost:3000>.

### Environment variables

Create `portfolio/.env.local`:

| Variable                               | Required | Purpose                                                        |
| -------------------------------------- | -------- | -------------------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`             | Yes      | Your Supabase project URL                                      |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Yes      | Supabase publishable key (`NEXT_PUBLIC_SUPABASE_ANON_KEY` also works) |
| `MICROLINK_API_KEY`                    | No       | Raises the screenshot limit; without it the free daily quota is used |

### Database

**New project:**

1. In Supabase, create an auth user for the admin account.
2. Set `admin_email` near the bottom of `supabase/schema.sql` to that user's email.
3. Run `supabase/schema.sql` in the SQL Editor. It creates the tables, security policies, storage bucket and seed data.
4. Run `supabase/work-slugs-and-text-fixes.sql` to store project URL slugs. This is optional (without it, slugs are made from the English title), but stored slugs keep links stable when a title changes.

**Existing database:** the other files in `supabase/` are idempotent migrations for databases created before a feature existed (work categories, project details, profile and links, the image bucket). Each one explains at the top what it adds, and all of them are safe to run more than once.

## Testing

```bash
cd portfolio
npm test            # run the unit tests once
npm run test:watch  # re-run on save
npm run lint
npm run build
```

Unit tests (Vitest) cover the pure helpers: project slugs, date ranges in English and Korean, work categories, statuses and detail fields, social link order and username handling, drag reorder logic, request body parsing, resume downloads, screenshot requests, saved preferences, and how admin form data becomes database rows.

## CI / CD

- **CI:** GitHub Actions (`.github/workflows/ci.yml`) installs dependencies and runs the test suite on every push to `main` and on every pull request.
- **CD:** Netlify builds the site with `@netlify/plugin-nextjs` and deploys every push to `main`.

## Get in touch

I'm open to full-stack and frontend roles, and to freelance work.

- 🌐 [oaziz.cc](https://oaziz.cc)
- 💼 [LinkedIn](https://www.linkedin.com/in/itsaslanov)
- 💻 [GitHub](https://github.com/itsaslanov)
- 📷 [Instagram @kr.oaziz](https://www.instagram.com/kr.oaziz)

## License

© 2026 Azizbek Aslanov. All rights reserved.
The source is public for portfolio review only. See [LICENSE](LICENSE).

<div align="center">

<sub>Designed and built by Azizbek Aslanov · Busan, South Korea</sub>

</div>
