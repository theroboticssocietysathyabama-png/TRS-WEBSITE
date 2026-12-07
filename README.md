# The Robotics Society — Sathyabama (TRS)

Official full-stack web platform and content management system for **The Robotics Society — Sathyabama (TRS)**, featuring an interactive Three.js public website and a role-protected administrative portal.

---

## Table of Contents

- [Architecture & Tech Stack](#architecture--tech-stack)
- [Features](#features)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Environment Configuration](#environment-configuration)
- [Local Development](#local-development)
- [Production Build & Deployment](#production-build--deployment)
- [Security & Performance](#security--performance)
- [Health & Verification](#health--verification)

---

## Architecture & Tech Stack

### Frontend (`client/`)
- **Framework:** React 18, TypeScript, Vite 5
- **Routing:** React Router v6
- **3D & Animations:** Three.js, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`, GSAP
- **Content & Networking:** `react-markdown` v9, Axios

### Backend (`server/`)
- **Runtime & API:** Node.js (`>=20`), Express 5, TypeScript
- **Database & Media:** MongoDB + Mongoose 9, GridFS (`teamBackgrounds`), `MediaAsset` collection, Cloudinary (`multer-storage-cloudinary`)
- **Security & Utilities:** `helmet`, `cors`, `express-rate-limit`, `jsonwebtoken`, Node `crypto` HMAC-SHA256 + constant-time `timingSafeEqual`, Multer 2, Nodemailer (SMTP)

---

## Features

### Public Website
- **Home (`/`)**: Interactive 3D robot canvas hero, starfield/particle background, announcement ticker bar, and session-aware splash loader.
- **About (`/about`)**: Dynamic mission, history timeline, hero media, and faculty content managed via CMS.
- **Team (`/team`)**: Configurable hero banner (desktop/mobile focal points & heights), division-grouped member roster, and achievement badge ticker.
- **Events (`/events`)**: Upcoming and completed events with venue, schedule, registration status, and links.
- **Gallery (`/gallery`)**: Month-organized event albums, photo/poster/certificate/video filtering, search, and full-screen lightbox viewer.
- **Blog (`/blog`, `/blog/:id`)**: Technical articles rendered safely with Markdown, 16:9 covers, and primary/co-author profiles.
- **Recruitment Intake (`/join`)**: Open/closed status gating, form validation, resume upload (`PDF`, `DOC`, `DOCX`), and confirmation email notifications.

### Admin Portal (`/admin`, `/login`)
- **Dashboard (`/admin`)**: Real-time counts across team members, events, galleries, blogs, badges, joiners, and quick announcement ticker broadcasting.
- **Team & Hero Management (`/admin/team`)**: Member CRUD, 3:4 client-side photo cropping, and Team Hero banner customization via GridFS.
- **Events, Gallery & Blogs (`/admin/events`, `/admin/gallery`, `/admin/blog`)**: Full CRUD workflows, draft/published publishing states, bulk gallery delete/move, and 16:9 crop/cover management.
- **Badges & About CMS (`/admin/badges`, `/admin/about`)**: Achievement badge assignments, About page CMS tabs, and ticker item management.
- **Joiners & Settings (`/admin/joiners`, `/admin/join-requests`, `/admin/settings`)**: Recruitment toggle, candidate review & CSV export, admin profile updates, and password rotation.

---

## Project Structure

```text
TRS-WEBSITE/
├── client/                  # React 18 + Vite frontend SPA
│   ├── public/              # Static assets (3D GLB model, logos, robots.txt, sitemap.xml)
│   ├── src/
│   │   ├── components/      # Shared UI, 3D robot/canvases, croppers, admin icons
│   │   ├── constants/       # Official team divisions and normalization helpers
│   │   ├── context/         # AuthContext (session JWT management)
│   │   ├── hooks/           # Scroll animation hooks
│   │   ├── pages/
│   │   │   ├── admin/       # Protected AdminLayout and management suites
│   │   │   └── website/     # Public pages (Home, About, Team, Events, Gallery, Blog, Join, Login)
│   │   ├── services/        # Axios instance, media URL resolver, domain API modules
│   │   └── utils/           # Blog cover serialization & badge icon helpers
│   ├── .env.example
│   ├── vercel.json          # SPA rewrites + security/asset cache headers
│   └── vite.config.ts
├── server/                  # Express + MongoDB TypeScript backend
│   ├── src/
│   │   ├── controllers/     # Auth, member, blog, gallery, ticker, badge, join, background, settings
│   │   ├── middleware/      # JWT verification (`requireAuth`, `optionalAuth`) & token signing
│   │   ├── models/          # Mongoose schemas & compound indexes
│   │   ├── routes/          # Modular Express API route definitions
│   │   ├── scripts/         # Admin seeding utility (`seedAdmins.ts`)
│   │   ├── utils/           # Environment validation (`envConfig.ts`), email, token types
│   │   └── server.ts        # App initialization, security middleware, compression, DB connection
│   └── .env.example
├── vercel.json              # Root Vercel deployment configuration
└── DEVELOPER.md             # Internal system and API reference
```

---

## Prerequisites

- **Node.js** `20.x` or higher
- **npm**
- **MongoDB** (MongoDB Atlas cluster or local MongoDB instance)

---

## Environment Configuration

Never commit `.env`, `.env.local`, or real secrets to version control. Use the `.env.example` templates as a baseline.

### Backend (`server/.env`)

| Variable | Required | Description |
| :--- | :--- | :--- |
| `NODE_ENV` | Production | Set to `production` on hosted environments |
| `PORT` | No | API listen port (defaults to `5000`) |
| `MONGO_URI` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes (Prod) | Strong random secret (`>= 32` chars) for signing/verifying JWTs |
| `PASSWORD_SALT` | Yes (Prod) | Strong random hex salt (`>= 16` chars) for HMAC-SHA256 password hashing |
| `CORS_ORIGIN` | Recommended | Comma-separated allowed frontend origin URLs (also supports `FRONT_URL`, `CLIENT_URL`, `PRODUCTION_FRONTEND_URL`) |
| `CLOUDINARY_CLOUD_NAME` | Optional | Cloudinary account name |
| `CLOUDINARY_API_KEY` | Optional | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Optional | Cloudinary API secret |
| `SMTP_HOST` | Optional | SMTP server hostname (e.g. `smtp.gmail.com`) |
| `SMTP_PORT` | Optional | SMTP server port (defaults to `587`) |
| `SMTP_USER` | Optional | SMTP sender email address |
| `SMTP_PASS` | Optional | SMTP password or app password |
| `ADMIN_1_EMAIL` .. `ADMIN_5_EMAIL` | Seeding | Admin account emails used by `npm run seed-admins` |
| `ADMIN_1_PASS` .. `ADMIN_5_PASS` | Seeding | Admin account passwords used by `npm run seed-admins` |

### Frontend (`client/.env` / Vercel Env)

| Variable | Description |
| :--- | :--- |
| `VITE_API_BASE` | Base URL of the production backend (e.g. `https://trs-website.onrender.com`) |
| `VITE_API_LOCAL` | Optional local Vite dev proxy target (defaults to `http://localhost:5000`) |

---

## Local Development

Install dependencies in both workspaces:

```bash
npm --prefix server install
npm --prefix client install
```

Provision admin accounts (requires `MONGO_URI`, `PASSWORD_SALT`, and `ADMIN_1_*`–`ADMIN_5_*` in `server/.env`):

```bash
npm --prefix server run seed-admins
```

Start backend and frontend dev servers in separate terminals:

```bash
# Terminal 1: Express API on http://localhost:5000
npm --prefix server run dev

# Terminal 2: Vite SPA on http://localhost:5173 (proxies /api to :5000)
npm --prefix client run dev
```

---

## Production Build & Deployment

### 1. Compile Production Artifacts

```bash
# Compile backend TypeScript -> server/dist/
npm --prefix server run build

# Typecheck & bundle frontend -> client/dist/
npm --prefix client run build
```

### 2. Backend Deployment (Render / Node Host)

- **Root Directory:** `server`
- **Build Command:** `npm install && npm run build`
- **Start Command:** `npm start` (`node dist/server.js`)
- Set all required production environment variables (`NODE_ENV=production`, `MONGO_URI`, `JWT_SECRET`, `PASSWORD_SALT`, `CORS_ORIGIN`, SMTP/Cloudinary if enabled).
- Run `npm run seed-admins` once against the production database after configuring credentials.

### 3. Frontend Deployment (Vercel)

- **Root Directory:** `client` (or repository root using synchronized `vercel.json` and `client/vercel.json`)
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- Configure `VITE_API_BASE` in Vercel Project Settings pointing to the live backend URL.
- Both `vercel.json` and `client/vercel.json` configure:
  - `/api/:match*` rewrite to the backend service and `/(.*)` SPA fallback to `/index.html`
  - Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`)
  - Immutable `Cache-Control` headers for hashed `/assets/*` bundles

---

## Security & Performance

- **Authentication & Cryptography:**
  - Bearer JWT (`8h` expiry) signed with `JWT_SECRET` (strictly enforced in `production`, never falls back to static secrets).
  - Constant-time password verification (`crypto.timingSafeEqual`) using `PASSWORD_SALT`.
  - Admin-only routes guarded by `requireAuth`; draft blogs gated behind verified admin tokens (`optionalAuth`).
- **Network & Upload Hardening:**
  - `helmet` security headers (`Cross-Origin-Resource-Policy: cross-origin` for cross-origin asset loading) and `x-powered-by` disabled.
  - Strict CORS checking in production (disallows `'null'` origins and requires matching configured origins or approved production domains).
  - Route-scoped request limits (`2mb` default JSON limit; `25mb` only on media/base64 routes).
  - Upload filtering blocks `image/svg+xml`, restricts resume payloads to `PDF`/`DOC`/`DOCX`, serves non-inline downloads with `Content-Disposition: attachment` and `nosniff`, and masks internal `500` error details in production.
  - Rate limiting across all `/api/*` endpoints (`1000` req / `15 min` per IP in production), `/api/auth/login` (`20` req / `15 min`), and `/api/join-requests` (`10` req / `hour`).
- **Load & Database Optimizations:**
  - Built-in asynchronous `zlib.gzip` response compression for JSON responses (`>= 1 KB`).
  - Short `Cache-Control: public, max-age=30, stale-while-revalidate=60` on public read endpoints and `no-store` on private/admin routes.
  - Mongoose `.lean()` read queries, compound indexes across core collections, MongoDB connection pooling (`maxPoolSize: 25`, `minPoolSize: 2`), HTTP keep-alive tuning, and graceful `SIGTERM`/`SIGINT` shutdown.

---

## Health & Verification

- **Liveness / Health Endpoint:** `GET /health` and `GET /api/health` report API status and Mongoose connection state (`mongo`, `mongoReadyState`).
- **Production Compilation Checks:**

```bash
npm --prefix server run build
npm --prefix client run build
```

- **Local Preview:**

```bash
npm --prefix client run preview
```
