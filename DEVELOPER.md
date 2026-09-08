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
| **Routing** | React Router v6 | Declarative client-side routing with scroll restoration |
| **3D & Canvas Graphics** | Three.js (WebGL) | Interactive 3D Robot container & background particle field |
| **Motion & Text FX** | GSAP (SplitText & ScrambleText) | Letter hopping mini-robot and cyber text decoding |
| **HTTP Client** | Axios | Configured API instance with JWT interceptors |
| **Backend Runtime** | Node.js & Express (TypeScript) | RESTful API server with modular controllers & routes |
| **Database** | MongoDB & Mongoose | Document database with schema validation & indexing |
| **Media Storage** | MongoDB GridFS & Cloudinary | Landscape team banners, event photos, and member avatars |
| **Security & Auth** | JWT, Helmet, bcrypt/HMAC-SHA256 | Admin session auth, rate limiting, and CORS lockdown |
| **Email Delivery** | Nodemailer (SMTP) | Automated confirmation emails for recruitment applications |

### 1.2 System Architecture Diagram

```mermaid
graph TD
    User([User Browser / Mobile])
    Admin([Administrator])

    subgraph Frontend [React 18 SPA - Vite Client]
        Splash[Splash Loader - Session Based]
        Routes[React Router v6]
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
│   │   └── assets/
│   │       ├── backgrounds/    # campus-bg.jpg, team-bg.png, etc.
│   │       ├── logos/          # trs-logo.jpg, favicon.png
│   │       └── models/         # RobotExpressive.glb (Three.js 3D Robot)
│   ├── src/
│   │   ├── components/         # Reusable presentation & visual components
│   │   │   ├── BadgeTicker.tsx # Achievement badge infinite carousel
│   │   │   ├── DomeSVG.tsx     # Hero decorative cyber geometry
│   │   │   ├── Footer.tsx      # Global footer with branding & social links
│   │   │   ├── HeroCanvas.tsx  # Optimized Three.js particle & starfield background
│   │   │   ├── HeroTitle.tsx   # GSAP hopping robot & SATHYABAMA decode title
│   │   │   ├── HeroTopicRotator.tsx # Cycling technical domain tags
│   │   │   ├── ImageCropper.tsx# Client-side 1:1 image cropping tool
│   │   │   ├── Loader.tsx      # In-page data fetching spinner
│   │   │   ├── Navbar.tsx      # Fixed navigation with persistent hamburger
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
│   │   │   │   ├── AdminLayout.tsx
│   │   │   │   ├── BadgesManagement.tsx
│   │   │   │   ├── BlogManagement.tsx
│   │   │   │   ├── Dashboard.tsx
│   │   │   │   ├── EventsManagement.tsx
│   │   │   │   ├── GalleryManagement.tsx
│   │   │   │   ├── NewJoiners.tsx
│   │   │   │   ├── Settings.tsx
│   │   │   │   ├── TeamBackgroundManager.tsx
│   │   │   │   ├── TeamHeroManager.tsx
│   │   │   │   ├── TeamManagement.tsx
│   │   │   │   └── TickerManagement.tsx
│   │   │   └── website/        # Public Views
│   │   │       ├── About.tsx, Blog.tsx, BlogPost.tsx, Events.tsx
│   │   │       ├── Gallery.tsx, Home.tsx, Join.tsx, Login.tsx, Team.tsx
│   │   ├── services/           # Axios service modules
│   │   ├── styles/             # Global CSS styles & design tokens
│   │   ├── types/              # TypeScript type definitions
│   │   ├── App.tsx             # Application router & session loader gateway
│   │   └── main.tsx            # React DOM mounting entry point
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── server/                     # Backend Node.js + Express + TypeScript API
│   ├── src/
│   │   ├── config/             # Database connection & GridFS bucket setup
│   │   ├── constants/          # Official teams & constants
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
│   │   ├── scripts/            # Admin seeding & database audit utilities
│   │   ├── utils/              # Email formatting & SMTP dispatcher
│   │   └── server.ts           # Express server bootstrap entry point
│   ├── package.json
│   └── tsconfig.json
│
├── DEVELOPER.md                # System Documentation (This file)
└── README.md
```

---

## 3. Database Schema Models (Mongoose)

### 3.1 `Member` (`server/src/models/Member.ts`)
Manages team member records across the 5 official TRS divisions.
```typescript
export interface IMember extends Document {
  name: string;
  dept: string;             // e.g., AIML, CSE, ECE, Mechanical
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

### 3.2 `TeamBackground` (`server/src/models/TeamBackground.ts`)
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

### 3.3 `Admin` (`server/src/models/Admin.ts`)
Stores administrator accounts with HMAC-SHA256 password hashing with a server-side static salt key.
```typescript
export interface IAdmin extends Document {
  name: string;
  email: string;            // Unique, lowercase, indexed
  passwordHash: string;     // HMAC-SHA256 hash
  role: 'superadmin' | 'admin' | 'editor';
  isActive: boolean;
  lastLogin?: Date;
}
```

### 3.4 `Event` (`server/src/models/Event.ts`)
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

### 3.5 `Blog` (`server/src/models/Blog.ts`)
Technical articles, project breakdowns, and club publications.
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

### 3.6 `Badge` (`server/src/models/Badge.ts`)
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

### 3.7 `JoinRequest` (`server/src/models/JoinRequest.ts`)
Recruitment applications submitted by students via the `/join` page.
```typescript
export interface IJoinRequest extends Document {
  name: string;
  email: string;            // Indexed
  phone: string;
  dept: string;
  year: string;
  team: string;             // Preferred division
  skills: string[];
  reason: string;           // Statement of purpose
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected';
}
```

---

## 4. Complete REST API Reference

All endpoints are prefixed with `/api`. Protected routes require an `Authorization: Bearer <token>` header verified by `requireAuth.ts`.

### 4.1 Authentication & Admin
- `POST /api/auth/login` — Authenticate admin credentials and receive JWT. (Rate limit: 5 req / 15 min)
- `GET /api/dashboard/stats` — **[Protected]** Return aggregate counts for Members, Events, Blogs, and Join Requests.
- `PUT /api/settings/profile` — **[Protected]** Update current administrator name & email.
- `PUT /api/settings/change-password` — **[Protected]** Update admin password hash.

### 4.2 Members & Team
- `GET /api/members` — Retrieve all active members sorted by division and hierarchy.
- `GET /api/members/:id` — Retrieve a single member's profile.
- `GET /api/members/division/:division` — Retrieve members filtered by canonical division.
- `POST /api/members` — **[Protected]** Create member (Validates name, department, official team, and optional LinkedIn/Instagram/GitHub URLs).
- `PUT /api/members/:id` — **[Protected]** Update member record.
- `DELETE /api/members/:id` — **[Protected]** Delete member record.

### 4.3 Team Page Hero & GridFS
- `GET /api/team-background` — Retrieve active team hero settings (focal coordinates, heights, image URL).
- `PUT /api/team-background` — **[Protected]** Update hero banner configuration.
- `POST /api/team-background/upload` — **[Protected]** Upload custom landscape banner into MongoDB GridFS bucket (supports PNG, JPEG, WebP up to 15MB).
- `GET /api/team-background/image/:id` — Stream raw binary image data from GridFS with HTTP caching headers.

### 4.4 Events
- `GET /api/events` — Retrieve all events (upcoming and completed).
- `GET /api/events/:id` — Retrieve single event details.
- `POST /api/events` — **[Protected]** Create new event.
- `PUT /api/events/:id` — **[Protected]** Update event details or toggle registration status.
- `DELETE /api/events/:id` — **[Protected]** Delete event.

### 4.5 Blogs & Technical Articles
- `GET /api/blogs` — Retrieve published articles.
- `GET /api/blogs/:id` — Retrieve single blog by ID or slug.
- `POST /api/blogs` — **[Protected]** Create article (supports author Member link).
- `PUT /api/blogs/:id` — **[Protected]** Update article.
- `DELETE /api/blogs/:id` — **[Protected]** Delete article.

### 4.6 Badges & Achievements
- `GET /api/badges` — Retrieve all assigned achievement badges.
- `POST /api/badges` — **[Protected]** Assign badge to a team member.
- `DELETE /api/badges/:id` — **[Protected]** Revoke/delete badge.

### 4.7 Recruitment (Join Requests)
- `POST /api/join-requests` — Submit application form. Automatically triggers SMTP email receipt to applicant. (Rate limit: 3 req / hour)
- `GET /api/join-requests` — **[Protected]** View recruitment submissions.
- `PUT /api/join-requests/:id` — **[Protected]** Update applicant status (`pending`, `reviewed`, `accepted`, `rejected`).

---

## 5. Core Frontend Architecture & Interactive Workflows

### 5.1 Global Entrance Loader (First-Entry-Only)
- **Problem Solved**: High-impact brand animations should welcome first-time visitors without becoming an annoying roadblock on page refreshes or route navigation.
- **Implementation (App.tsx)**:
  - Initializes state using `sessionStorage.getItem('trs-loader-shown') === 'true'`.
  - First session visit ➔ `<SplashLoader />` executes canvas logo reveal, hold, zoom, and fade-out ➔ On complete, writes `'true'` to `sessionStorage`.
  - Page refresh or internal route changes ➔ Loader is skipped immediately with 0 delay.

### 5.2 Home Page Hero & 3D Visuals
- **Desktop Layout**:
  - Left side (58% width): `HeroTitle` featuring GSAP SplitText character-hopping mini-robot across `THE ROBOTICS SOCIETY` + ScrambleText decode for `SATHYABAMA`.
  - `HeroTopicRotator`: Smoothly transitions emerging tech domains (Computer Vision, Autonomous Systems, IoT, etc.).
  - Right side: `DomeSVG` cyber wireframe and Three.js starfield (`HeroCanvas.tsx`).
  - Scroll down: Interactive WebGL 3D Robot container (`Robot3D.tsx`) with orbit controls and idle animations.
- **Mobile-Only Hero Optimization (`<= 860px` down to `320px`)**:
  - Symmetrical centering of the entire hero composition.
  - Responsive `clamp()` typography: `clamp(2.5rem, 11.2vw, 4.2rem)` scaling down safely without viewport overflow.
  - Robot hop trajectory dynamically clamped with `Math.min(targetX, maxRestX)` to prevent horizontal clipping.

### 5.3 Team Page — Two-Stage Scroll Experience
- **Architecture (Team.tsx)**:
  1. **Landing State (`scrollY = 0`)**: Clean landscape hero photo only. Text overlay is hidden (`opacity: 0`).
  2. **Scroll Phase**: A passive scroll listener attaches `.tm-revealed` to the hero container, smoothly sliding and fading the **"OUR TEAM"** frosted glass cyber card directly **on top of the photo**.
  3. **Continue Scrolling**: Photo + overlaid text scroll together out of view.
  4. **Content Phase**: `BadgeTicker`, 5 Division tabs (`Admin`, `Technical`, `Management`, `Design & Media`, `Logistics`), and member cards follow.
- **Social Links Integration**:
  - Cards conditionally display **LinkedIn + Instagram + GitHub** circular glass buttons (`target="_blank" rel="noopener noreferrer"`).
  - Backward compatible: Members with only partial or no social links render without empty button placeholders.

### 5.4 Mobile Navigation & Persistent Background
- **Architecture (Navbar.tsx)**:
  - The `.nav-ham` button owns its frosted glass background (`background: rgba(4, 8, 24, 0.88)`, `backdrop-filter: blur(12px)`, `border: 1px solid rgba(0, 212, 255, 0.35)`).
  - Remains consistently visible with high contrast over hero banners, white backgrounds, cards, and the footer.
  - Layering hierarchy: `.nav-nav: 1050`, `.nav-ham: 1055`, `.nav-overlay: 1090`, `.nav-drawer: 1100`.

### 5.5 Admin Hero Manager (TeamHeroManager.tsx)
- Integrated inside `TeamManagement.tsx` subtab.
- Features **Dual Live Previews** (Desktop View + Mobile Phone Simulator) showing the live Image + Text overlay composition.
- Interactive horizontal focal point sliders (`0% - 100%`) for mobile and desktop cropping control.
- Height presets (`Compact`, `Normal`, `Large`).
- MongoDB GridFS direct upload pipeline with instant preview and default restoration.

---

## 6. Security, Hardening & Ergonomics

1. **Hidden Admin Portal Shortcuts**:
   - Keyboard triggers: `Ctrl + Shift + A`, `Ctrl + Shift + T`, `Ctrl + Shift + L`, or `Ctrl + ~`.
   - Touch trigger: Triple-tap the TRS logo in the navigation header within 600ms.
   - Input guard: Shortcuts ignore keypresses if the user is typing inside `<input>`, `<textarea>`, or content-editable elements.
2. **Password Security**:
   - Stored passwords utilize HMAC-SHA256 signatures with a static salt secret (`PASSWORD_SALT`).
3. **Payload & Upload Security**:
   - Normal JSON requests are restricted to 1MB.
   - Profile photo and GridFS routes support payloads up to 15–20MB for high-resolution graphics.
4. **CORS & Environment Boundaries**:
   - Local development permits private network origins for mobile device testing.
   - Production restricts origins strictly to registered production domains.
5. **Accessibility & Motion Preference**:
   - Every animation respects `prefers-reduced-motion: reduce`, providing immediate rendering without transitional movement for users with vestibular sensitivities.

---

## 7. Local Development & Deployment

### 7.1 Prerequisites
- **Node.js**: `v20.x` or higher
- **MongoDB**: Local `mongod` service or MongoDB Atlas cluster URI
- **Cloudinary / SMTP**: Credentials for media CDN and email notifications

### 7.2 Environment Configuration

#### `server/.env`
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/trs
CORS_ORIGIN=http://localhost:5173
JWT_SECRET=your_jwt_secret_key_here
PASSWORD_SALT=your_password_salt_key_here

# Cloudinary CDN Configuration
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# SMTP Email Configuration (Gmail App Password or custom SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
```

#### `client/.env`
```env
VITE_API_BASE=http://localhost:5000
```

### 7.3 Installation & Execution Commands

```bash
# 1. Start Server
cd server
npm install
npm run create-admin    # Seeds initial administrator account
npm run dev             # Launches ts-node-dev hot reload at :5000

# 2. Start Client (in a separate terminal)
cd client
npm install
npm run dev             # Launches Vite dev server at :5173
```

### 7.4 Production Build Verification

```bash
# Build & verify backend TypeScript compilation
cd server
npm run build           # Executes tsc (0 errors)

# Build & verify frontend Vite production bundle
cd client
npm run build           # Executes tsc && vite build (0 errors)
```

---

## 8. Maintainer & Extension Guidelines

1. **Adding a New Team Division**:
   - Update `OFFICIAL_TEAMS` in both `client/src/constants/teams.ts` and `server/src/constants/teams.ts`.
   - Update Mongoose enum validation in `server/src/models/Member.ts`.
2. **Adding New Social Profile Types to Members**:
   - Add the field to `IMember` and `MemberSchema` in `server/src/models/Member.ts`.
   - Add controller normalization and URL validation in `server/src/controllers/memberController.ts`.
   - Add the field to `TeamMember` in `client/src/types/index.ts` and `CreateMemberPayload` in `client/src/services/admin/teamService.ts`.
   - Update `TeamManagement.tsx` form inputs and `Team.tsx` card social row rendering.
3. **Updating Hero 3D Models**:
   - Place optimized `.glb` models inside `client/public/assets/models/`.
   - Load through Three.js `GLTFLoader` with texture compression in `client/src/components/Robot3D.tsx`.

---
*Maintained by The Robotics Society — Sathyabama (TRS) Technical Division.*
