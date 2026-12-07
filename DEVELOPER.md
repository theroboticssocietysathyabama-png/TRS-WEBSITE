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
| **Media Storage** | MongoDB GridFS & Cloudinary | Landscape team banners, event photos, and member avatars |
| **Security & Auth** | JWT, Helmet, HMAC-SHA256 | Admin session auth, rate limiting, and CORS lockdown |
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
        AuthMW[JWT Auth Middleware]
        RateLimit[Express Rate Limiter & Helmet]
        Controllers[Member, Event, Blog, Badge, Hero Controllers]
        GridFS[MongoDB GridFS Storage Engine]
        MailUtil[SMTP Email Dispatcher]
    end

    subgraph Persistence [Data Layer]
        MongoDB[(MongoDB Database)]
        GridFSBuckets[(GridFS Files & Chunks)]
        CloudinaryCDN[(Cloudinary Media CDN)]
    end

    User --> Splash
    Splash --> Routes
    Routes --> HomeView & TeamView & Pages
    Admin --> AdminPanel
    
    HomeView & TeamView & Pages -- Public REST API --> RateLimit
    AdminPanel -- Authenticated REST API (Bearer JWT) --> AuthMW
    
    AuthMW --> Controllers
    RateLimit --> Controllers
    Controllers --> MongoDB
    Controllers --> GridFS
    Controllers --> MailUtil
    GridFS --> GridFSBuckets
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
│   │   │   │   └── BlogCoverManager.tsx # Cloudinary cover uploader & previewer
│   │   │   ├── BadgeTicker.tsx # Achievement badge infinite carousel
│   │   │   ├── DomeSVG.tsx     # Hero decorative cyber geometry
│   │   │   ├── Footer.tsx      # Global footer with branding & social links
│   │   │   ├── HeroCanvas.tsx  # Optimized Three.js particle & starfield background
│   │   │   ├── HeroTitle.tsx   # GSAP hopping robot & SATHYABAMA decode title
│   │   │   ├── HeroTopicRotator.tsx # Cycling technical domain tags
│   │   │   ├── ImageCropper.tsx# Client-side 1:1 image cropping tool
│   │   │   ├── Loader.tsx      # In-page data fetching spinner
│   │   │   ├── Navbar.tsx      # Fixed navigation with persistent hamburger & transparent logo
│   │   │   ├── Robot3D.tsx     # WebGL 3D Robot container (Three.js)
│   │   │   ├── SplashLoader.tsx# Global first-entry session loader
│   │   │   ├── TickerBar.tsx   # Live announcement ticker
│   │   │   └── TRSIntro/       # Canvas logo reveal animations
│   │   ├── constants/          # Official teams, divisions, and badges
│   │   ├── context/            # AuthContext (JWT & login state)
│   │   ├── hooks/              # Custom React hooks (e.g., useScrollAnimations)
│   │   ├── lib/                # GSAP registration & motion helpers
│   │   ├── pages/
│   │   │   ├── admin/          # Protected Admin interfaces
│   │   │   │   ├── AboutContentManagement.tsx
│   │   │   │   ├── AdminLayout.tsx       # Sidebar, mobile drawer, branding & nav
│   │   │   │   ├── BadgesManagement.tsx   # Badge assignment with native SVG badges
│   │   │   │   ├── BlogManagement.tsx     # Article CRUD with Cloudinary covers
│   │   │   │   ├── Dashboard.tsx          # Real-time metrics & system stats
│   │   │   │   ├── EventsManagement.tsx   # Event schedule & registration toggling
│   │   │   │   ├── GalleryManagement.tsx  # Photo gallery curation
│   │   │   │   ├── NewJoiners.tsx         # Join responses, resume previews & CSV export
│   │   │   │   ├── Settings.tsx           # Password & admin settings
│   │   │   │   ├── TeamBackgroundManager.tsx # Landscape hero uploader
│   │   │   │   ├── TeamHeroManager.tsx    # Live dual simulator preview & focal controls
│   │   │   │   ├── TeamManagement.tsx     # Member directory & division manager
│   │   │   │   └── TickerManagement.tsx   # Announcement ticker editor
│   │   │   └── website/        # Public Views
│   │   │       ├── About.tsx, Blog.tsx, BlogPost.tsx, Events.tsx
│   │   │       ├── Gallery.tsx, Home.tsx, Join.tsx, Login.tsx, Team.tsx
│   │   ├── services/           # Axios service modules
│   │   ├── styles/             # Global CSS styles & design tokens
│   │   ├── types/              # TypeScript type definitions
│   │   ├── utils/              # Client utilities
│   │   │   ├── badgeIcons.tsx  # Dynamic SVG vector badge renderers
│   │   │   ├── blogCover.ts    # Cover placeholder & normalization
│   │   │   └── eventUtils.ts   # Date & time formatting
│   │   ├── App.tsx             # Application router, titles & session loader
│   │   └── main.tsx            # React DOM mounting entry point
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── server/                     # Backend Node.js + Express + TypeScript API
│   ├── src/
│   │   ├── config/             # Database connection & GridFS bucket setup
│   │   ├── constants/          # Official teams & divisions
│   │   ├── controllers/        # Route controllers handling business logic
│   │   │   ├── aboutController.ts
│   │   │   ├── authController.ts
│   │   │   ├── badgeController.ts
│   │   │   ├── blogController.ts
│   │   │   ├── dashboardController.ts
│   │   │   ├── eventController.ts
│   │   │   ├── galleryController.ts
│   │   │   ├── joinController.ts
│   │   │   ├── memberController.ts
│   │   │   ├── settingsController.ts
│   │   │   ├── teamBackgroundController.ts
│   │   │   └── tickerController.ts
│   │   ├── middleware/         # requireAuth, rateLimiter, gridfsUpload
│   │   ├── models/             # Mongoose Schema Definitions
│   │   │   ├── About.ts, Admin.ts, Badge.ts, Blog.ts, Event.ts
│   │   │   ├── Gallery.ts, JoinRequest.ts, Member.ts, TeamBackground.ts, Ticker.ts
│   │   ├── routes/             # Express route declarations
│   │   ├── scripts/            # Database seed utilities
│   │   │   └── seedAdmins.ts   # Automated multi-admin provisioning script (reads .env)
│   │   ├── utils/              # Email formatting & SMTP dispatcher
│   │   └── server.ts           # Express server bootstrap entry point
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
Stores administrator accounts with HMAC-SHA256 salted password hashing.
```typescript
export interface IAdmin extends Document {
  name: string;
  email: string;            // Unique, lowercase, indexed
  passwordHash: string;     // HMAC-SHA256 hash using PASSWORD_SALT
  isActive: boolean;        // Default: true
  lastLogin?: Date;
  comparePassword(plain: string): boolean;
}

// Static helper
Admin.hashPassword(plain: string): string
```

### 3.2 `JoinRequest` (`server/src/models/JoinRequest.ts`)
Recruitment applications submitted by candidates via the `/join` page with optional LinkedIn, GitHub, and Resume uploads.
```typescript
export interface IJoinRequest extends Document {
  name: string;
  email: string;            // Indexed
  phone: string;
  year: string;             // 1st Year, 2nd Year, etc.
  branch: string;           // AIML, CSE, ECE, Mechanical, etc.
  team: string;             // Official division applied for
  skills: string;
  interestReason: string;
  reason?: string;
  linkedinUrl?: string;     // Optional LinkedIn Profile URL
  githubUrl?: string;       // Optional GitHub Profile URL
  resumeUrl?: string;       // Cloudinary or storage document URL
  resumeName?: string;      // Original uploaded filename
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
  coordinators: Array<{ name: string; contact?: string; role?: string }>;
}
```

### 3.7 `Blog` (`server/src/models/Blog.ts`)
Technical articles, project breakdowns, and club publications with Cloudinary covers.
```typescript
export interface IBlog extends Document {
  title: string;
  slug: string;
  excerpt: string;
  content: string;          // Markdown or formatted HTML content
  author?: string;
  memberId?: Schema.Types.ObjectId; // Reference to Member
  tags: string[];
  category: string;
  photo?: string;
  published: boolean;
}
```

---

## 4. Complete REST API Reference

All endpoints are prefixed with `/api`. Protected routes require an `Authorization: Bearer <token>` header verified by `requireAuth.ts`.

### 4.1 Authentication & Admin
- `POST /api/auth/login` — Authenticate admin credentials and receive JWT. (Rate limit: 10 req / 15 min)
- `GET /api/dashboard/stats` — **[Protected]** Return aggregate counts for Members, Events, Blogs, and Join Requests.
- `PUT /api/settings/profile` — **[Protected]** Update current administrator name & email.
- `PUT /api/settings/change-password` — **[Protected]** Update admin password hash.

### 4.2 Recruitment & Join Responses
- `POST /api/join` — Submit recruitment application. Automatically dispatches SMTP receipt to candidate. (Rate limit: 10 req / 15 min)
- `GET /api/join/responses` — **[Protected]** Fetch all submitted join applications.
- `GET /api/join/export` — **[Protected]** Stream formatted CSV export of all candidates.

### 4.3 Members & Team
- `GET /api/members` — Retrieve all active members sorted by division and hierarchy.
- `GET /api/members/:id` — Retrieve a single member's profile.
- `GET /api/members/division/:division` — Retrieve members filtered by canonical division.
- `POST /api/members` — **[Protected]** Create member (supports optional LinkedIn, Instagram, GitHub URLs).
- `PUT /api/members/:id` — **[Protected]** Update member record.
- `DELETE /api/members/:id` — **[Protected]** Delete member record.

### 4.4 Team Page Hero & GridFS
- `GET /api/team-background` — Retrieve active team hero settings (focal coordinates, heights, image URL).
- `PUT /api/team-background` — **[Protected]** Update hero banner configuration.
- `POST /api/team-background/upload` — **[Protected]** Upload custom landscape banner into MongoDB GridFS bucket (supports PNG, JPEG, WebP up to 15MB).
- `GET /api/team-background/image/:id` — Stream raw binary image data from GridFS with HTTP caching headers.

### 4.5 Events
- `GET /api/events` — Retrieve all events (upcoming and completed).
- `GET /api/events/:id` — Retrieve single event details.
- `POST /api/events` — **[Protected]** Create new event.
- `PUT /api/events/:id` — **[Protected]** Update event details or toggle registration status.
- `DELETE /api/events/:id` — **[Protected]** Delete event.

### 4.6 Blogs & Technical Articles
- `GET /api/blogs` — Retrieve published articles.
- `GET /api/blogs/:id` — Retrieve single blog by ID or slug.
- `POST /api/blogs` — **[Protected]** Create article (supports author Member link & Cloudinary cover).
- `PUT /api/blogs/:id` — **[Protected]** Update article.
- `DELETE /api/blogs/:id` — **[Protected]** Delete article.

### 4.7 Badges & Achievements
- `GET /api/badges` — Retrieve all assigned achievement badges.
- `POST /api/badges` — **[Protected]** Assign badge to a team member.
- `DELETE /api/badges/:id` — **[Protected]** Revoke/delete badge.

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

### 6.3 Production Compilation Checks

```bash
# Verify backend TypeScript compilation
cd server
npm run build          # Compiles cleanly via tsc (0 errors)

# Verify frontend TypeScript & Vite bundle
cd client
npm run build          # Compiles cleanly via tsc && vite build (0 errors)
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
