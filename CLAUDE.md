# CLAUDE.md — Wandera: Luxury Travel Commerce & Editorial Platform

## 1. Project Overview

**Wandera** is a full-stack Luxury Travel Commerce & Editorial Platform built for modern travel agencies and tourism businesses (UMKM/PT). It replaces manual processes and static websites with an integrated digital experience.

**Goals:**
- Provide an immersive, cinematic, mobile-first travel discovery experience.
- Enable streamlined booking with integrated payment (deposit, partial, full).
- Offer an internal CMS for managing destinations, articles, media, and pricing — no external headless CMS needed.
- Achieve strong SEO through server-rendered pages, dynamic metadata, and SEO-optimized articles.
- Support bilingual content (EN/ID) with editorial-quality translations.

**Target Users:**
- **Customers/Travelers** — browse destinations, book trips, manage wishlist and booking history.
- **Admins** — manage content, pricing, availability, bookings, and media.
- **Super Admins** — full system control including user and role management.

---

## 2. Tech Stack

| Category | Technology |
|---|---|
| Framework | Next.js (App Router) |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui + Lucide Icons |
| Animation | Framer Motion |
| Database | PostgreSQL |
| ORM | Prisma ORM |
| Authentication | Better Auth |
| Validation | Zod |
| Forms | React Hook Form |
| State Management | Zustand |
| Object Storage | Cloudflare R2 |
| Payment Gateway | Midtrans |
| Rich Text Editor | Tiptap |
| Package Manager | pnpm |
| Deployment | VPS Linux + Docker + Nginx |
| Rendering | Hybrid (RSC + Client Components) |

---

## 3. Project Structure

```
app/
├── (marketing)/          # Public-facing pages (landing, destinations, articles)
│   ├── page.tsx
│   ├── destinations/
│   └── articles/
├── dashboard/            # Authenticated user dashboard
│   ├── bookings/
│   ├── wishlist/
│   └── profile/
├── admin/                # Internal CMS / admin panel
│   ├── destinations/
│   ├── articles/
│   ├── bookings/
│   ├── media/
│   └── users/
└── api/                  # Route Handlers (webhooks, uploads, etc.)
    ├── auth/
    ├── payment/
    └── storage/

components/
├── ui/                   # shadcn/ui base components
├── shared/               # Reusable app-level components
├── layout/               # Header, Footer, Nav, Sidebar
└── motion/               # Framer Motion wrapper components

features/
├── auth/                 # Login, register, session
├── booking/              # Booking wizard, traveler form
├── destinations/         # Destination cards, detail, gallery
├── articles/             # Article list, detail, editor
├── media/                # Upload, media library
├── payment/              # Midtrans integration, payment status
├── reviews/              # Review form, display
├── search/               # Search bar, filters
└── admin/                # Admin-specific feature components

server/
├── auth/                 # Better Auth config and helpers
├── db/                   # Prisma client singleton
├── payment/              # Midtrans server-side logic, webhook verification
├── storage/              # Cloudflare R2 upload helpers
├── actions/              # Server Actions (booking, auth, CMS)
└── repositories/         # Database query functions (per entity)

lib/
├── validations/          # Zod schemas (per feature)
├── formatters/           # Date, currency, text formatters
├── i18n/                 # EN/ID translation utilities
├── seo/                  # Metadata builders, sitemap helpers
└── utils/                # Generic utility functions

store/                    # Zustand stores (per feature)
types/                    # Shared TypeScript types and interfaces
styles/                   # Global CSS, Tailwind config overrides
prisma/                   # schema.prisma, migrations, seed
public/                   # Static assets (fonts, icons, og images)
```

---

## 4. Key Features

- **Cinematic Landing Page** — Hero, featured destinations, featured articles, immersive responsive UI.
- **Destination Catalog** — Listing with search & filters, detail page with gallery, itinerary, pricing, availability, related destinations, and SEO metadata.
- **Booking System** — Multi-step wizard: select date/travelers → fill traveler data → choose payment method (deposit/partial/full).
- **Payment Gateway (Midtrans)** — QRIS, bank transfer, e-wallet; server-side webhook verification and booking status sync.
- **User Dashboard** — Booking history, booking detail, wishlist management, profile settings.
- **Wishlist System** — Save/remove destinations, quick access panel.
- **SEO Journal / Articles** — Rich text editor (Tiptap), category/tags, dynamic slug routing, SEO metadata per article.
- **Internal Admin CMS** — Full CRUD for destinations, articles, media, bookings, users, and SEO metadata.
- **Media Management** — Image upload (gallery, thumbnail, cover), embedded/unlisted video, alt text, media categorization via Cloudflare R2.
- **Multilingual Content (EN/ID)** — Bilingual fields on destinations and articles; UI translations managed in `lib/i18n/`.
- **Role-Based Access Control** — `SUPER_ADMIN`, `ADMIN`, `USER` roles enforced on protected routes and Server Actions.
- **SEO Infrastructure** — Dynamic metadata, OpenGraph, sitemap, image optimization, server-rendered pages.

---

## 5. Architecture & Data Flow

### High-Level Architecture

```
Browser (Client)
    │
    ▼
Next.js App Router (Frontend + BFF)
    ├── Server Components  → fetch data directly from DB via Prisma
    ├── Client Components  → UI interactions, form state, Zustand
    └── Server Actions / Route Handlers → business logic, validation, DB writes
                │
                ├── PostgreSQL (via Prisma ORM)
                ├── Cloudflare R2 (media storage)
                └── Midtrans (payment)
                        │
                        └── Webhook → Route Handler → DB status update
```

### Data Flow

1. **Page Load (RSC):** Server Component fetches data from PostgreSQL via Prisma repository → renders HTML → sends to browser.
2. **Booking Flow:** Client form → Server Action → Zod validation → DB draft booking → Midtrans transaction creation → return payment token → client completes payment → Midtrans webhook → Server Route Handler verifies signature → updates booking/payment status in DB.
3. **Media Upload:** Client selects file → Server Action generates R2 presigned URL → client uploads directly to R2 → Server Action saves asset metadata to DB.
4. **Authentication:** Better Auth handles session creation/verification; middleware protects `/dashboard` and `/admin` routes by role.

### Rendering Strategy

- **Public marketing pages** → SSG or ISR for performance and SEO.
- **Destination/Article detail** → SSR with dynamic metadata.
- **Dashboard/Admin** → SSR with auth guard; data fetched server-side.
- **Interactive forms** → Client Components calling Server Actions.

---

## 6. Development Guidelines

### Coding Conventions

- Use **TypeScript strict mode** (`"strict": true` in tsconfig.json). No `any`.
- All API payloads and form inputs **must be validated with Zod** before any business logic runs.
- **Server Actions and Route Handlers** own all business logic, DB access, and payment logic. Client Components handle only UI and interactions.
- Use **async Server Components** for data fetching — never `useEffect` for initial data.
- **Never expose secrets or Prisma client** to the browser bundle.
- Handle errors explicitly; use typed error responses from Server Actions.

### Naming Conventions

| Item | Convention | Example |
|---|---|---|
| Files (components) | `kebab-case.tsx` | `destination-card.tsx` |
| Files (utilities) | `kebab-case.ts` | `format-currency.ts` |
| React Components | `PascalCase` | `DestinationCard` |
| Server Actions | `camelCase`, verb-first | `createBooking`, `updateDestination` |
| Zod schemas | `camelCase` + `Schema` suffix | `bookingSchema`, `destinationSchema` |
| Zustand stores | `camelCase` + `Store` suffix | `bookingStore`, `authStore` |
| DB repositories | `camelCase` + `Repository` suffix | `destinationRepository` |
| Env variables | `SCREAMING_SNAKE_CASE` | `MIDTRANS_SERVER_KEY` |
| Prisma models | `PascalCase` | `Destination`, `Booking` |

### Component Rules

- Place **page-level data fetching** in Server Components (`app/**/page.tsx`).
- Mark files with `"use client"` only when they use browser APIs, hooks, or event handlers.
- Compose large pages from smaller feature components in `features/`.
- Keep `components/ui/` as pure, unstyled (or minimally styled) primitives.
- Animation components live in `components/motion/` as thin Framer Motion wrappers.

### State Management

- **Zustand** for client-side global state (cart/booking draft, UI state, user preferences).
- **Server state / async data** → fetch in Server Components or use React's `cache()` utility; do not use SWR/React Query unless a specific use case requires it. <!-- assumption -->
- **Form state** → React Hook Form only; no controlled inputs with `useState` for forms.
- **URL state** (filters, search, pagination) → `useSearchParams` / `nuqs`. <!-- assumption -->

### API Design

- Prefer **Server Actions** over Route Handlers for form submissions and mutations.
- Use **Route Handlers** only for: Midtrans webhook, file upload endpoints, and any third-party callback.
- All Route Handler responses follow `{ success: boolean, data?: T, error?: string }` shape. <!-- assumption -->
- REST pattern for Route Handlers; no GraphQL. <!-- assumption -->

### Styling

- Use **Tailwind CSS v4** utility classes exclusively. No inline `style={{}}` props.
- Use `cn()` (from `lib/utils.ts`) for conditional class merging.
- Design mobile-first: start with base styles, add `md:` / `lg:` breakpoints.
- Cinematic/luxury visual language: dark tones, elegant typography, smooth transitions via Framer Motion.
- No raw CSS files except `app/globals.css` for Tailwind base and custom CSS variables.

### Internationalization

- Bilingual content fields stored directly in DB (`title_en`, `title_id`, `body_en`, `body_id`).
- UI strings managed in `lib/i18n/` locale files.
- Locale detection via URL prefix (`/en/`, `/id/`) or user preference. <!-- assumption -->

---

## 7. Environment & Configuration

Create a `.env.local` file (never commit it). Required variables:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/wandera"

# Better Auth
BETTER_AUTH_SECRET="..."
BETTER_AUTH_URL="http://localhost:3000"

# Midtrans
MIDTRANS_SERVER_KEY="..."
MIDTRANS_CLIENT_KEY="..."
MIDTRANS_IS_PRODUCTION="false"

# Cloudflare R2
R2_ACCOUNT_ID="..."
R2_ACCESS_KEY_ID="..."
R2_SECRET_ACCESS_KEY="..."
R2_BUCKET_NAME="..."
R2_PUBLIC_URL="..."

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY="..."
```

**Config files:**
- `prisma/schema.prisma` — database schema and models.
- `prisma.config.ts` — Prisma config overrides if needed.
- `next.config.ts` — Next.js config (image domains, redirects, headers).
- `tsconfig.json` — TypeScript config (`strict: true`, path aliases).
- `components.json` — shadcn/ui registry config.
- `tailwind.config.ts` — Tailwind theme, plugins. <!-- assumption: file exists -->
- `.env.local` — local environment variables (gitignored).

---

## 8. Commands

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Lint
pnpm lint

# Type check
pnpm tsc --noEmit

# Prisma: generate client after schema change
pnpm prisma generate

# Prisma: push schema to DB (dev)
pnpm prisma db push

# Prisma: run migrations (production)
pnpm prisma migrate deploy

# Prisma: open Prisma Studio
pnpm prisma studio

# Prisma: seed database
pnpm prisma db seed
```

---

## 9. Important Notes for Claude

### Always Do

- **Always use TypeScript** — no `.js` files in `app/`, `features/`, `server/`, or `lib/`.
- **Always validate with Zod** at every Server Action and Route Handler entry point before touching the DB.
- **Always use Server Components** for initial data fetching; only add `"use client"` when strictly necessary.
- **Always use Prisma** for all DB access — never raw SQL queries.
- **Always protect admin routes** — check session and role in middleware or at the top of each admin Server Action.
- **Always follow the feature-first folder structure** — new features go in `features/<name>/`, not scattered in `components/`.
- **Always use `cn()`** from `lib/utils.ts` for conditional Tailwind class merging.
- **Always use React Hook Form + Zod** (`zodResolver`) for all user-facing forms.
- **Always verify Midtrans webhook signatures server-side** before updating any booking or payment status.
- **Always handle bilingual content** — any user-facing text field on DB models needs `_en` and `_id` variants.

### Never Do

- **Never use inline `style={{}}`** — use Tailwind classes only.
- **Never put business logic or DB calls in Client Components** — they belong in Server Actions or Route Handlers.
- **Never use `any` in TypeScript** — define proper types in `types/` or colocate with the feature.
- **Never commit `.env.local`** or any file containing secrets.
- **Never use an external headless CMS** (Contentful, Sanity, etc.) — the internal admin CMS is the source of truth.
- **Never skip Zod validation** on any input that comes from the client.
- **Never use `useEffect` for data fetching** on initial render — use async Server Components or Server Actions.
- **Never add a new `npm` package** without checking if pnpm is the package manager (`pnpm add`).

### Preferred Patterns

- Prefer **named exports** over default exports for components in `features/` and `server/`. <!-- assumption -->
- Prefer **repository pattern** in `server/repositories/` — keep raw Prisma calls out of Server Actions.
- Prefer **Zod `safeParse`** over `parse` in Server Actions to return typed errors without throwing.
- Prefer **Framer Motion `variants`** over inline `animate` props for reusable animations.
- Prefer **`next/image`** for all images — never raw `<img>` tags.
- Prefer **`next/link`** for all internal navigation — never raw `<a>` tags.
- Prefer **shadcn/ui components** before building custom UI from scratch.
