# The Robotics Society — Sathyabama (TRS)
## Complete Website & System Developer Documentation

This document serves as the official and comprehensive developer reference for **The Robotics Society — Sathyabama (TRS)** web application. It documents the end-to-end architecture, monorepo layout, database models, REST APIs, frontend components, state management, animations, administrative tools, security protocols, and deployment procedures.

---

## 1. Executive Summary & Architecture

The TRS website is engineered as a high-performance, modern full-stack web application designed with a cyberpunk / robotics dark theme with vibrant cyan highlights (`#00d4ff`), deep space backdrops (`#000005`, `#010208`), frosted glass layers (`backdrop-filter`), hardware-accelerated animations, and responsive layouts across all mobile, tablet, and desktop viewports.

### 1.1 Tech Stack Matrix

| Domain | Technology / Library | Role & Details |
| :--- | :--- | :--- |
| **Frontend Framework** | React 18 (TypeScript) | Component-driven Single Page Application (SPA) |
| **Build & Bundler** | Vite 5 | Lightning-fast HMR, Rollup production bundling |
| **Routing** | React Router v6 | Declarative client-side routing with dynamic document titles & scroll restoration |
| **3D & Canvas Graphics** | Three.js (WebGL) | Interactive 3D Robot container & background particle field |
| **Motion & Text FX** | GSAP (SplitText & ScrambleText) | Letter hopping mini-robot and cyber text decoding |
| **HTTP Client** | Axios | Configured API instance with JWT interceptors |
| **Backend Runtime** | Node.js & Express (TypeScript) | RESTful API server with modular controllers & routes |
| **Database** | MongoDB & Mongoose | Document database with schema validation & indexing |
| **Media Storage** | MongoDB MediaAsset & GridFS | Binary media storage (`MediaAsset` up to 12 MB) and GridFS team banners |
| **Security & Auth** | JWT (`HttpOnly` cookie), CSRF, Helmet, `scrypt` | Session cookies + HMAC `X-CSRF-Token`, strict CORS lockdown, NoSQL/multipart guards |
| **Email Delivery** | Nodemailer (SMTP) | Automated confirmation emails for recruitment applications |

### 1.2 System Architecture Diagram

```mermaid
graph TD
    User([User Browser / Mobile])
    Admin([Administrator])

    subgraph Frontend [React 18 SPA - Vite Client]
        Splash[Splash Loader - Session Based]
        Routes[React Router v6 + Dynamic Titles]
        HomeView[Home Page + 3D Robot & Starfield]
        TeamView[Team Page + Scroll Hero & Member Grid]
        Pages[About, Events, Gallery, Blog, Join]
        AdminPanel[Admin Dashboard & Management Suites]
    end

    subgraph Backend [Express API Server - Node.js]
        AuthMW[JWT Cookie & CSRF Middleware]
        RateLimit[Express Rate Limiter & Helmet]
        Controllers[Member, Event, Blog, Gallery, Badge, Join, Hero, Ticker Controllers]
        MediaStore[MongoDB MediaAsset & GridFS Storage]
        MailUtil[SMTP Email Dispatcher]
    end

    subgraph Persistence [Data Layer]
        MongoDB[(MongoDB Database)]
        MediaDocs[(MediaAsset Binary Docs)]
        GridFSBuckets[(GridFS Files & Chunks)]
    end

    User --> Splash
    Splash --> Routes
    Routes --> HomeView & TeamView & Pages
    Admin --> AdminPanel
    
    HomeView & TeamView & Pages -- Public REST API --> RateLimit
    AdminPanel -- Cookie Session + X-CSRF-Token --> AuthMW
    
    AuthMW --> Controllers
    RateLimit --> Controllers
    Controllers --> MongoDB
    Controllers --> MediaStore
    Controllers --> MailUtil
    MediaStore --> MediaDocs & GridFSBuckets
```

---

## 2. Monorepo Directory Structure

```text
TRS-WEBSITE/
├── client/                     # Frontend React 18 + Vite Application
│   ├── public/                 # Static assets (3D GLB models, logos, backgrounds)
│   │   ├── assets/
│   │   │   ├── backgrounds/    # campus-bg.jpg, team-bg.png, sist-dome.jpg
│   │   │   ├── logos/          # trs-transparent-logo.png, letter-t.png, etc.
│   │   │   └── models/         # RobotExpressive.glb (Three.js 3D Robot)
│   │   ├── robots.txt          # SEO Crawler Directives
│   │   └── sitemap.xml         # Canonical URL Sitemap Index
│   ├── src/
│   │   ├── components/         # Reusable presentation & visual components
│   │   │   ├── admin/          # Admin-specific suites
│   │   │   │   ├── AdminIcons.tsx       # Crisp, professional SVG cyber vector icons
│   │   │   │   └── BlogCoverManager.tsx # Media cover uploader & previewer
│   │   │   ├── BadgeTicker.tsx # Achievement badge infinite carousel
│   │   │   ├── DomeSVG.tsx     # Hero decorative cyber geometry
│   │   │   ├── Footer.tsx      # Global footer with branding & social links
│   │   │   ├── HeroCanvas.tsx  # Optimized Three.js particle & starfield background
│   │   │   ├── HeroTitle.tsx   # GSAP hopping robot & SATHYABAMA decode title
│   │   │   ├── HeroTopicRotator.tsx # Cycling technical domain tags
│   │   │   ├── ImageCropper.tsx# Client-side 1:1 image cropping tool
│   │   │   ├── Loader.tsx      # In-page data fetching spinner
│   │   │   ├── Navbar.tsx      # Fixed navigation with persistent hamburger & transparent logo
│   │   │   ├── Robot3D.tsx     # Lazy-loaded WebGL 3D Robot container (Three.js)
│   │   │   ├── SplashLoader.tsx# Lazy-loaded first-entry session loader
│   │   │   ├── TickerBar.tsx   # Live announcement ticker
│   │   │   └── TRSIntro/       # Canvas logo reveal animations
│   │   ├── constants/          # Official teams, divisions, and badges
│   │   ├── context/            # AuthContext (cookie session restore & auth state)
│   │   ├── hooks/              # Custom React hooks (useScrollAnimations, useRecruitmentStatus)
│   │   ├── lib/                # GSAP registration & motion helpers
│   │   ├── pages/
│   │   │   ├── admin/          # Protected Admin interfaces (route code-split)
│   │   │   │   ├── AboutContentManagement.tsx # About CMS & announcement ticker management
│   │   │   │   ├── AdminLayout.tsx       # Sidebar, mobile drawer, branding & nav
│   │   │   │   ├── BadgesManagement.tsx   # Badge assignment with native SVG badges
│   │   │   │   ├── BlogManagement.tsx     # Article CRUD with author/media support
│   │   │   │   ├── Dashboard.tsx          # Real-time metrics, /api/health diagnostics & quick ticker
│   │   │   │   ├── EventsManagement.tsx   # Event schedule, coordinators & registration toggling
│   │   │   │   ├── GalleryManagement.tsx  # Photo gallery curation & batch operations
│   │   │   │   ├── NewJoiners.tsx         # Join responses, resume previews & CSV export
│   │   │   │   ├── Settings.tsx           # Recruitment control, profile & password settings
│   │   │   │   ├── TeamHeroManager.tsx    # Live dual simulator preview & focal controls
│   │   │   │   └── TeamManagement.tsx     # Member directory & division manager
│   │   │   └── website/        # Public Views (route code-split except initial Home entry)
│   │   │       ├── About.tsx, Blog.tsx, BlogPost.tsx, Events.tsx
│   │   │       ├── Gallery.tsx, Home.tsx, Join.tsx, Login.tsx, Team.tsx
│   │   ├── services/           # Axios client, mediaUrl helpers, domain & admin API services
│   │   ├── styles/             # Global CSS styles & design tokens
│   │   ├── types/              # TypeScript type definitions
│   │   ├── utils/              # Client utilities
│   │   │   ├── badgeIcons.tsx  # Dynamic SVG vector badge renderers
│   │   │   ├── blogCover.ts    # Cover placeholder & normalization
│   │   │   └── eventUtils.ts   # Strict IST date & time parsing/formatting
│   │   ├── App.tsx             # Application router (React.lazy code-split), titles & session loader
│   │   └── main.tsx            # React DOM mounting entry point
│   ├── tests/                  # Automated frontend unit & integration tests (node --test)
│   ├── eslint.config.js        # ESLint v10 flat configuration
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── server/                     # Backend Node.js + Express + TypeScript API
│   ├── src/
│   │   ├── config/             # Database connection & GridFS bucket setup
│   │   ├── constants/          # Official teams & divisions
│   │   ├── controllers/        # Route controllers handling business logic
│   │   │   ├── authController.ts
│   │   │   ├── badgeController.ts
│   │   │   ├── blogController.ts
│   │   │   ├── dashboardController.ts
│   │   │   ├── galleryController.ts
│   │   │   ├── joinController.ts
│   │   │   ├── memberController.ts
│   │   │   ├── settingsController.ts
│   │   │   ├── teamBackgroundController.ts
│   │   │   └── tickerController.ts
│   │   ├── middleware/         # requireAuth, optionalAuth, rate limiters
│   │   ├── models/             # Mongoose Schema Definitions
│   │   │   ├── Admin.ts, Badge.ts, Blog.ts, Event.ts, Gallery.ts
│   │   │   ├── GalleryImage.ts, JoinRequest.ts, MediaAsset.ts
│   │   │   ├── Member.ts, SiteData.ts, TeamBackground.ts, TickerItem.ts
│   │   ├── routes/             # Express route declarations (incl. siteDataRoutes, mediaRoutes, eventsRoutes)
│   │   ├── scripts/            # Database seed utilities
│   │   │   └── seedAdmins.ts   # Automated multi-admin provisioning script (reads .env)
│   │   ├── utils/              # cookies, email, envConfig, fileSignatures, requestSanitizer, tokenPayload
│   │   └── server.ts           # Express server bootstrap entry point
│   ├── tests/                  # Automated backend security & API integration tests (node --test)
│   ├── .env                    # Production / staging backend environment variables (git-ignored)
│   ├── .env.example            # Environment configuration template
│   ├── package.json
│   └── tsconfig.json
│
├── DEVELOPER.md                # Official System Documentation
├── README.md                   # Repository overview
└── vercel.json                 # Single-page app routing rewrites for edge deployment
```

---

## 3. Database Schema Models (Mongoose)

### 3.1 `Admin` (`server/src/models/Admin.ts`)
Stores administrator accounts using per-record random salts with `crypto.scryptSync` password hashing (`tokenVersion` invalidates sessions on password change; legacy HMAC hashes remain verifiable on login).
```typescript
export interface IAdmin extends Document {
  name: string;
  email: string;            // Unique, lowercase, indexed
  passwordHash: string;     // scrypt$salt$hash (legacy HMAC-SHA256 supported for verification)
  role: 'admin' | 'superadmin';
  tokenVersion: number;
  isActive: boolean;        // Default: true
  lastLogin?: Date;
  comparePassword(plain: string): boolean;
}
```

### 3.2 `JoinRequest` (`server/src/models/JoinRequest.ts`)
Recruitment applications submitted via `/join` with unique normalized `email` indexing (`ensureJoinRequestIndexes`), optional LinkedIn/GitHub URLs, and private `MediaAsset` resume uploads.
```typescript
export interface IJoinRequest extends Document {
  name: string;
  registerNumber?: string;
  email: string;            // Unique, lowercase
  phone: string;
  year: string;
  branch: string;
  team: string;             // Primary selected division
  teams: string[];          // Multi-team selections
  skills: string;
  interestReason: string;
  reason?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  resumeUrl?: string;       // Private /api/media/:id URL or trusted URL
  resumeName?: string;
  feeAmount: number;        // Default: 650
  createdAt: Date;
}
```

### 3.3 `Member` (`server/src/models/Member.ts`)
Manages team member records across the 5 official TRS divisions.
```typescript
export interface IMember extends Document {
  name: string;
  dept: string;             // AIML, CSE, ECE, Mechanical, etc.
  year: string;             // 1st Year, 2nd Year, 3rd Year, 4th Year
  division: string;         // 'Admin' | 'Technical' | 'Management' | 'Design & Media' | 'Logistics'
  team?: string;            // Synchronized with division
  skills: string[];         // Array of technical capabilities
  photo: string;            // Base64 data URL or Cloudinary URL
  role?: string;            // Lead, Vice Chair, Mentor, Core Member, etc.
  linkedin?: string;        // Optional LinkedIn Profile URL
  instagram?: string;       // Optional Instagram Profile URL
  github?: string;          // Optional GitHub Profile URL
  isActive: boolean;        // Default: true
  createdAt: Date;
  updatedAt: Date;
}
```

### 3.4 `TeamBackground` (`server/src/models/TeamBackground.ts`)
Controls the responsive landscape hero banner on the Team Page with GridFS file storage and focal point coordinates.
```typescript
export interface ITeamBackground extends Document {
  imageUrl: string;         // GridFS streaming URL (/api/team-background/image/:id) or static asset
  gridFsFileId?: Schema.Types.ObjectId;
  desktopFocalX: number;    // 0 to 100 (horizontal focal percentage for desktop)
  mobileFocalX: number;     // 0 to 100 (horizontal focal percentage for mobile)
  desktopHeight: string;    // 'compact' | 'normal' | 'large'
  mobileHeight: string;     // 'compact' | 'normal' | 'large'
  enabled: boolean;
  updatedAt: Date;
}
```

### 3.5 `Badge` (`server/src/models/Badge.ts`)
Official achievement badges assigned to standout members.
```typescript
export interface IBadge extends Document {
  memberId?: Schema.Types.ObjectId;
  memberName: string;
  badgeType: 'top-performer' | 'event-architect' | 'hall-of-innovators' | 'innovation-builder' | 'future-builder';
  badgeLabel: string;
  reason?: string;
  issuedAt: Date;
}
```

### 3.6 `Event` (`server/src/models/Event.ts`)
Houses technical workshops, hackathons, guest lectures, and symposiums.
```typescript
export interface IEvent extends Document {
  title: string;
  type: string;             // Workshop, Hackathon, Symposium, Webinar
  category: string;
  date: string;
  time: string;
  venue: string;
  description: string;
  regLink: string;          // Registration link
  regClosed: boolean;       // If true, registration is marked closed
  photo: string;
  coordinators: Array<{
    memberId?: Schema.Types.ObjectId;
    name: string;
    role?: string;
    phone?: string;
    email?: string;
    photo?: string;
    division?: string;
    team?: string;
  }>;
}
```

### 3.7 `Blog` (`server/src/models/Blog.ts`)
Technical articles, project breakdowns, and club publications with `/api/media/:id` or external image covers and primary/co-author references.
```typescript
export interface IBlog extends Document {
  title: string;
  slug: string;
  excerpt: string;
  content: string;          // Markdown or formatted HTML content
  authors: Array<{
    authorType: 'team' | 'manual';
    memberId?: Schema.Types.ObjectId;
    authorName?: string;
    authorRole?: string;
    authorPhoto?: string;
    role?: 'primary' | 'co-author';
  }>;
  tags: string[];
  category: string;
  featuredImage?: string;
  published: boolean;
}
```

---

## 4. Complete REST API Reference

All endpoints are prefixed with `/api`. Protected routes authenticate via the `HttpOnly` `trs_session` cookie (or `Authorization: Bearer <token>`), enforce derived `X-CSRF-Token` validation on state-changing cookie requests, and emit `Cache-Control: no-store` on authenticated/private responses.

### 4.1 Authentication, Health & Settings
- `GET /api/health` — Public API and MongoDB readiness check (`readyState`, `mongo: connected | disconnected`).
- `POST /api/auth/login` — Authenticate admin credentials and set `HttpOnly` session cookie.
- `POST /api/auth/logout` — Clear session cookie.
- `GET /api/auth/me` — **[Protected]** Return authenticated administrator profile.
- `GET /api/dashboard/stats` — **[Protected]** Return aggregate counts and server-side event status tallies.
- `PUT /api/settings/profile` — **[Protected]** Update current administrator name & email.
- `PUT /api/settings/change-password` — **[Protected]** Update password hash and increment `tokenVersion`.

### 4.2 Recruitment & Join Responses
- `GET /api/join-requests/status` — Public recruitment open/closed check (fail-closed `503` if DB unavailable).
- `PUT /api/join-requests/status` — **[Protected]** Toggle global recruitment open/closed status.
- `POST /api/join-requests` — Submit recruitment application (JSON or multipart with PDF/DOCX resume; deduplicated by email).
- `GET /api/join-requests` — **[Protected]** Fetch all submitted join applications.
- `GET /api/join-requests/export` — **[Protected]** Stream formula-safe CSV export of all candidates.

### 4.3 Members, Team Hero & Badges
- `GET /api/members` / `GET /api/members/:id` — Retrieve active members sorted by division and hierarchy.
- `POST /api/members` / `PUT /api/members/:id` / `DELETE /api/members/:id` — **[Protected]** Member CRUD (`deleteMember` cleans up `Badge.memberId`; `updateMember` syncs `Badge.memberName`).
- `GET /api/team-background` — Retrieve active team hero settings.
- `GET /api/team-background/image` — Stream GridFS image or safely redirect to active non-GridFS URL.
- `PUT /api/team-background` / `POST /api/team-background/upload` / `DELETE /api/team-background` — **[Protected]** Manage team hero banner & GridFS asset lifecycle.
- `GET /api/badges` — Retrieve assigned achievement badges.
- `POST /api/badges/assign` / `DELETE /api/badges/:id` — **[Protected]** Assign badge (validates active `Member` reference) or revoke badge.

### 4.4 Events, Gallery, Blogs, Media, Tickers & SiteData
- `GET /api/events` / `GET /api/events/:id` — Retrieve events with coordinator metadata.
- `POST /api/events` / `PUT /api/events/:id` / `DELETE /api/events/:id` — **[Protected]** Non-destructive event & coordinator CRUD.
- `GET /api/gallery` / `GET /api/gallery/:eventId` — Retrieve galleries (`404` when missing) & deduplicated `storageUsedMB`.
- `POST /api/gallery` / `POST /api/gallery/upload` / `PUT /api/gallery/:id` / `PUT /api/gallery/image/:id` / `DELETE /api/gallery/:id` / `DELETE /api/gallery/image/:id` / `POST /api/gallery/bulk-delete` / `POST /api/gallery/bulk-move` — **[Protected]** Atomic batch operations & ref-counted `MediaAsset` cleanup.
- `GET /api/blogs` / `GET /api/blogs/:id` — Public published blogs; admin view returns drafts (`Cache-Control: no-store`).
- `POST /api/blogs` / `PUT /api/blogs/:id` / `DELETE /api/blogs/:id` — **[Protected]** Blog CRUD validating `team` author references and preserving primary/co-authors.
- `POST /api/media/upload` / `GET /api/media/:id` / `DELETE /api/media/:id` — Magic-byte validated `MediaAsset` storage (`isPrivate` enforces admin auth).
- `GET /api/tickers` / `GET /api/tickers/admin` / `POST /api/tickers` / `PUT /api/tickers/:id` / `PUT /api/tickers/:id/toggle` / `DELETE /api/tickers/:id` — Ticker feed with strict expiry validation (`400` on invalid dates).
- `GET /api/site-data` / `GET /api/site-data/:key` / `PUT /api/site-data/:key` / `POST /api/site-data/:key/append` / `DELETE /api/site-data/:key` — Allowlisted & schema-validated CMS/config store (private keys hidden from unauthenticated callers).

---

## 5. Security & Environment Configuration

### 5.1 Credential Policy
- **Zero In-Code Secrets**: All administrator usernames, passwords, API secrets, and encryption keys are strictly loaded from `server/.env`.
- **Git Protection**: `server/.env` is strictly excluded in `.gitignore` and must never be committed.

### 5.2 `server/.env` Specification

```env
# Network & Server Port
PORT=5000
CORS_ORIGIN=http://localhost:5173

# Database Connection URI
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/trs

# Authentication & Cryptography Keys (generate strong random hex secrets; never commit real values)
JWT_SECRET=<GENERATE_64_CHAR_HEX_JWT_SECRET>
PASSWORD_SALT=<GENERATE_32_CHAR_HEX_PASSWORD_SALT>

# Cloudinary CDN Configuration (optional)
CLOUDINARY_CLOUD_NAME=<YOUR_CLOUDINARY_CLOUD_NAME>
CLOUDINARY_API_KEY=<YOUR_CLOUDINARY_API_KEY>
CLOUDINARY_API_SECRET=<YOUR_CLOUDINARY_API_SECRET>

# SMTP Email Configuration (Nodemailer)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=<YOUR_SMTP_EMAIL>
SMTP_PASS=<YOUR_SMTP_APP_PASSWORD>

# Administrator Logins & Passwords
ADMIN_1_EMAIL=<ADMIN_1_EMAIL>
ADMIN_1_PASS=<ADMIN_1_STRONG_PASSWORD>

ADMIN_2_EMAIL=<ADMIN_2_EMAIL>
ADMIN_2_PASS=<ADMIN_2_STRONG_PASSWORD>

ADMIN_3_EMAIL=<ADMIN_3_EMAIL>
ADMIN_3_PASS=<ADMIN_3_STRONG_PASSWORD>

ADMIN_4_EMAIL=<ADMIN_4_EMAIL>
ADMIN_4_PASS=<ADMIN_4_STRONG_PASSWORD>

ADMIN_5_EMAIL=<ADMIN_5_EMAIL>
ADMIN_5_PASS=<ADMIN_5_STRONG_PASSWORD>
```

---

## 6. Development & Deployment Procedures

### 6.1 Prerequisites
- **Node.js**: `v20.x` or higher
- **MongoDB**: MongoDB Atlas Cluster or local MongoDB instance

### 6.2 Running the Application

```bash
# 1. Start Server
cd server
npm install
npm run seed-admins    # Provisions or updates all 5 admin accounts from .env
npm run dev            # Starts Express server at http://localhost:5000

# 2. Start Client (in a separate terminal)
cd client
npm install
npm run dev            # Starts Vite development server at http://localhost:5173
```

### 6.3 Build, Lint & Automated Test Commands

```bash
# Verify backend TypeScript compilation and automated security/API test suite
cd server
npm run build          # Compiles cleanly via tsc (0 errors)
npm test               # Rebuilds and runs server/tests/*.test.cjs (isolated from live Atlas DB)

# Verify frontend TypeScript, ESLint, Vite bundle, and client unit/UI test suite
cd client
npm run lint           # Runs ESLint flat config across src/**/*.{ts,tsx} (0 errors)
npm run build          # Compiles cleanly via tsc && vite build with route code-splitting
npm test               # Runs client/tests/*.test.cjs
```

---

## 7. UX & Design Standards

1. **Zero Emojis**:
   - All notifications, tabs, badges, cards, and admin tools use native, crisp inline SVG vectors (see `AdminIcons.tsx` and `badgeIcons.tsx`).
2. **Transparent Branding**:
   - Navigation and portal headers use the clean, transparent TRS brand mark (`/assets/logos/trs-transparent-logo.png`).
3. **Responsive Cyber Aesthetic**:
   - Dark background base (`#000008`), glowing cyan borders (`rgba(0, 212, 255, 0.2)`), Orbitron headings, Rajdhani body text, and Share Tech Mono data labels.
4. **Accessible Fallbacks**:
   - All animations honor `prefers-reduced-motion: reduce`.
   - Contrast ratios comply with WCAG AA guidelines for cyber-themed interfaces.

---
*Maintained by The Robotics Society — Sathyabama (TRS) Technical Division.*
