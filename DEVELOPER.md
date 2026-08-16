# TRS Club Website — Developer Documentation

This document serves as the comprehensive developer guide for the **TRS (The Robotics Society) Sathyabama** website. It outlines the architecture, directory layouts, configuration, database schemas, API routes, frontend components, and scripts required to build, run, and extend this application.

---

## 1. High-Level Architecture

The project is structured as a decoupled monorepo containing two main folders:
- **`client/`**: A React 18 Single Page Application (SPA) built with TypeScript and Vite. It utilizes raw Three.js for interactive 3D visualizations.
- **`server/`**: A Node.js and Express REST API built with TypeScript. It connects to a MongoDB database (via Mongoose), stores images using Cloudinary, and sends email notifications via Nodemailer (SMTP).

```mermaid
graph TD
    Client[React SPA Client] -- REST API --> Express[Express API Server]
    Express -- Read/Write --> MongoDB[(MongoDB Database)]
    Express -- Upload Media --> Cloudinary[Cloudinary CDN]
    Express -- Send Confirmation --> SMTP[SMTP Server / Nodemailer]
```

---

## 2. Directory Layouts

### 2.1 Client Folder Structure
The [client](file:///c:/Projects/TRS/client) application houses the entire user interface and public assets.

*   [package.json](file:///c:/Projects/TRS/client/package.json) — Core scripts, React 18, and Three.js dependencies.
*   [vite.config.ts](file:///c:/Projects/TRS/client/vite.config.ts) — Vite configuration for plugins, assets, and server proxy.
*   `public/` — Assets served statically, such as logos, campus backgrounds, and 3D models.
    *   `assets/models/RobotExpressive.glb` — The 3D robot model loaded by Three.js.
*   `src/` — React application source code:
    *   [App.tsx](file:///c:/Projects/TRS/client/src/App.tsx) — Main layout, router configuration, page routing, and Splash Loader initialization.
    *   [main.tsx](file:///c:/Projects/TRS/client/src/main.tsx) — The application entry point mounting React to the DOM.
    *   `components/` — Reusable presentation and interactive components:
        *   [Robot3D.tsx](file:///c:/Projects/TRS/client/src/components/Robot3D.tsx) — Main interactive 3D robot container.
        *   [HeroCanvas.tsx](file:///c:/Projects/TRS/client/src/components/HeroCanvas.tsx) — High-performance Three.js background particle animation.
        *   [Navbar.tsx](file:///c:/Projects/TRS/client/src/components/Navbar.tsx) & [Footer.tsx](file:///c:/Projects/TRS/client/src/components/Footer.tsx) — Structural layout elements.
        *   [ImageCropper.tsx](file:///c:/Projects/TRS/client/src/components/ImageCropper.tsx) — Utility for cropping user photos during upload.
        *   [Loader.tsx](file:///c:/Projects/TRS/client/src/components/Loader.tsx) & [SplashLoader.tsx](file:///c:/Projects/TRS/client/src/components/SplashLoader.tsx) — Animated screen loaders.
    *   `context/` — State providers:
        *   [AuthContext.tsx](file:///c:/Projects/TRS/client/src/context/AuthContext.tsx) — Manages authentication token and administrator state.
    *   `pages/` — Top-level views split into public pages and administrative interfaces:
        *   `website/` — Public views (Home, About, Team, Events, Gallery, Blog, BlogPost, Join, Login).
        *   `admin/` — Protected dashboards (AdminLayout, Dashboard, TeamManagement, EventsManagement, NewJoiners, Settings).
    *   `services/` — Axios configurations and API service integration wrappers:
        *   [axiosInstance.ts](file:///c:/Projects/TRS/client/src/services/axiosInstance.ts) — Default Axios setup appending JWT Bearer tokens to requests.
    *   `styles/` — Global CSS styling sheets.
    *   `types/` — Shared TypeScript interface declarations.

### 2.2 Server Folder Structure
The [server](file:///c:/Projects/TRS/server) application manages requests, handles database models, and provides utility scripts.

*   [package.json](file:///c:/Projects/TRS/server/package.json) — Backend dependencies, ts-node-dev configuration, and seed scripts.
*   `src/` — Server source code:
    *   [server.ts](file:///c:/Projects/TRS/server/src/server.ts) — The primary server entry point. Configures Helmet, global CORS, Express rate-limit, body parsing limits, error handling, database connection, and routing.
    *   `controllers/` — Request handlers mapping inputs to database mutations:
        *   [authController.ts](file:///c:/Projects/TRS/server/src/controllers/authController.ts) — Administrator login logic.
        *   [memberController.ts](file:///c:/Projects/TRS/server/src/controllers/memberController.ts) — CRUD operations for member rosters, including Cloudinary upload integrations.
        *   [joinController.ts](file:///c:/Projects/TRS/server/src/controllers/joinController.ts) — Form validations and handlers for prospective member requests.
        *   [settingsController.ts](file:///c:/Projects/TRS/server/src/controllers/settingsController.ts) — Admin profile management and credentials updates.
        *   [dashboardController.ts](file:///c:/Projects/TRS/server/src/controllers/dashboardController.ts) — Aggregates count summaries for administrative statistics.
    *   `middleware/` — Express request gatekeepers:
        *   [requireAuth.ts](file:///c:/Projects/TRS/server/src/middleware/requireAuth.ts) — JSON Web Token validator protecting secure endpoints.
        *   [generateToken.ts](file:///c:/Projects/TRS/server/src/middleware/generateToken.ts) — Utility for creating sign-in JWTs.
    *   `models/` — MongoDB Mongoose schema models.
    *   `routes/` — Endpoint definitions mapping paths to controllers.
    *   `scripts/` — Database migration, testing, and administration utility scripts.
    *   `utils/` — Utility files:
        *   [email.ts](file:///c:/Projects/TRS/server/src/utils/email.ts) — SMTP configuration and HTML email formatting.

---

## 3. Database Schema Models

The database models are defined using Mongoose schemas. Below are the key data interfaces.

### 3.1 Admin Schema
Tracks administrator login profiles. Password verification is performed using a custom HMAC-SHA256 signature with a system-wide static salt key.
*   **Path**: [Admin.ts](file:///c:/Projects/TRS/server/src/models/Admin.ts)
*   **Fields**:
    *   `name` (String, Required): Name of the administrator.
    *   `email` (String, Required, Unique, Lowercase, Indexed): Login email.
    *   `passwordHash` (String, Required): HMAC-SHA256 hashed password.
    *   `isActive` (Boolean, Default: `true`): Determines status.
    *   `lastLogin` (Date): Records the timestamp of the last login session.

### 3.2 Member Schema
Manages club members displayed in the public and admin views.
*   **Path**: [Member.ts](file:///c:/Projects/TRS/server/src/models/Member.ts)
*   **Fields**:
    *   `name` (String, Required, Indexed): Full name of the member.
    *   `dept` (String, Required): Department (e.g., `AIML`, `AIR`, `AIDS`, `CS`).
    *   `year` (String): Year of study (e.g., `1st Year`, `2nd Year`, `3rd Year`, `4th Year`).
    *   `division` (String, Required, Enum): Options: `Technical`, `Management`, `Design`, `Logistics`, `Media`.
    *   `skills` (Array of Strings): Specific technical capabilities.
    *   `photo` (String): Cloudinary image URL or base64 encoded thumbnail.
    *   `role` (String): Custom title/role (e.g., `Lead`, `Member`).
    *   `linkedin` (String): LinkedIn URL.
    *   `instagram` (String): Instagram URL.
    *   `isActive` (Boolean, Default: `true`): Status indicator.

### 3.3 Event Schema
Houses scheduled and archived events.
*   **Path**: [Event.ts](file:///c:/Projects/TRS/server/src/models/Event.ts)
*   **Fields**:
    *   `title` (String, Required): Event title.
    *   `type` (String): Type (e.g., `Workshop`, `Hackathon`).
    *   `category` (String): Internal category tags.
    *   `date` (String): Calendar date representation.
    *   `time` (String): Timing detail.
    *   `venue` (String): Location/Platform.
    *   `description` (String): Event outline details.
    *   `regLink` (String): Registration link (e.g., Google Form).
    *   `regClosed` (Boolean, Default: `false`): Closes registration buttons when `true`.

### 3.4 Join Request Schema
Stores recruitment forms submitted by prospective students.
*   **Path**: [JoinRequest.ts](file:///c:/Projects/TRS/server/src/models/JoinRequest.ts)
*   **Fields**:
    *   `name` (String, Required): Student's full name.
    *   `email` (String, Required, Lowercase, Indexed): Student email.
    *   `phone` (String, Required): Student contact phone number.
    *   `year` (String, Required): Current college year.
    *   `branch` (String): Branch of study.
    *   `team` (String): Preferred club division.
    *   `reason` (String): Pitch for joining the club (max 2000 chars).

---

## 4. API Endpoints Reference

All endpoints are prefixed with `/api`. Security rules are enforced via the [requireAuth.ts](file:///c:/Projects/TRS/server/src/middleware/requireAuth.ts) middleware.

| Route | Method | Access | Description |
| :--- | :--- | :--- | :--- |
| `/auth/login` | POST | Public | Authenticates admin credentials, returns JWT. Limit: 5 requests per 15 mins. |
| `/dashboard/stats` | GET | Protected | Returns aggregate dashboard metrics (Members, Join Requests, Events count). |
| `/join-requests` | POST | Public | Submits a recruitment form, triggers email. Limit: 3 requests per hour. |
| `/join-requests` | GET | Protected | Retrieves all recruitment applications. |
| `/members` | GET | Public | Returns all active member records. |
| `/members/:id` | GET | Public | Returns a single member's details. |
| `/members/division/:division` | GET | Public | Returns members filtered by team division. |
| `/members` | POST | Protected | Creates a new member. Accepts base64 image data (limit 20MB). |
| `/members/:id` | PUT | Protected | Modifies details of a specific member. |
| `/members/:id` | DELETE | Protected | Permanently removes a member from the registry. |
| `/events` | GET | Public | Returns list of events, sorted by creation date. |
| `/events` | POST | Protected | Creates a new event. |
| `/events/:id` | PUT | Protected | Updates existing event records. |
| `/events/:id` | DELETE | Protected | Deletes an event record. |
| `/settings/profile` | PUT | Protected | Updates current logged-in admin username and email. |
| `/settings/change-password`| PUT | Protected | Hashes and updates login credentials. |
| `/health` | GET | Public | Confirms running status and database connection states. |

---

## 5. Frontend Visual Effects (Three.js)

The application utilizes Raw Three.js libraries dynamically.

### 5.1 Interactive 3D Robot Component
The [Robot3D.tsx](file:///c:/Projects/TRS/client/src/components/Robot3D.tsx) component initializes a interactive WebGL context.
*   **Model Asset**: [RobotExpressive.glb](file:///c:/Projects/TRS/client/public/assets/models/RobotExpressive.glb) is loaded using `GLTFLoader`.
*   **Lighting Matrix**:
    *   `AmbientLight`: General soft bluish illumination.
    *   `DirectionalLight` (Key, Fill, Rim): Highlights model definition, adding depth.
    *   `PointLight`: Placed at the chest center to simulate a pulsing power reactor core.
*   **Controls**: Includes `OrbitControls` configured with soft constraints (`dampingFactor: 0.06`, `minDistance`, `maxDistance`) and slow auto-rotation.
*   **Animations**: Employs an `AnimationMixer` to automatically execute the model's `'Idle'` animations sequence.
*   **Performance Optimization**: Employs custom material traversing, adjusting metalness, roughness, and emissive parameters based on mesh names, ensuring smooth client processing.

### 5.2 Starfield & Particle Canvas
The [HeroCanvas.tsx](file:///c:/Projects/TRS/client/src/components/HeroCanvas.tsx) provides a full-bleed interactive background on the homepage.
*   **Performance Tuning**: Runs at a locked frame rate threshold of **40 FPS (25ms)**. Sets `powerPreference` to `'low-power'` and forces device pixel ratios to `1` (avoiding high-DPI overhead).
*   **Particle Generation**: Generates 280 white stars drifting forward along the Z-axis, resetting position once passed, combined with 80 cyan drifting atmospheric particles.
*   **Visual Assets**: Adds a wireframe icosahedron sphere and rotating orbits offset on the right-hand panel, alongside an animated scan beam moving vertically across the viewport.
*   **Parallax**: Translates mouse movements (`mousemove`) into subtle camera tilting angles.

---

## 6. Local Setup and Deployment

### 6.1 Requirements
*   **Node.js**: version `20.x` or newer.
*   **MongoDB**: local database instance or Mongo Atlas cluster connection.
*   **Cloudinary Account**: required for profile image storage.

### 6.2 Setup Steps

1.  **Configure Server Environment Variables**
    Create a `.env` file in the [server](file:///c:/Projects/TRS/server) folder matching the variables in [server/.env.example](file:///c:/Projects/TRS/server/.env.example):
    ```env
    PORT=5000
    MONGO_URI=mongodb+srv://... (or mongodb://localhost:27017/trs)
    CORS_ORIGIN=http://localhost:5173
    JWT_SECRET=use_a_strong_random_hash_key
    PASSWORD_SALT=use_a_strong_random_hash_key
    CLOUDINARY_CLOUD_NAME=your_cloud_name
    CLOUDINARY_API_KEY=your_api_key
    CLOUDINARY_API_SECRET=your_api_secret
    
    # SMTP details for candidate application response emails
    SMTP_HOST=smtp.gmail.com
    SMTP_PORT=587
    SMTP_USER=your-email@gmail.com
    SMTP_PASS=your-google-app-password
    ```

2.  **Configure Client Environment Variables**
    Create a `.env` file in the [client](file:///c:/Projects/TRS/client) folder:
    ```env
    VITE_API_BASE=http://localhost:5000
    ```

3.  **Install & Start Server**
    ```bash
    cd server
    npm install
    # Seed the initial admin account
    npm run create-admin
    # Run the server in hot-reload mode
    npm run dev
    ```

4.  **Install & Start Client**
    Open a new terminal window:
    ```bash
    cd client
    npm install
    # Launch Vite client
    npm run dev
    ```

---

## 7. Development & Testing Scripts

Several auxiliary scripts are configured in the server's package config to aid operations:

*   **Initialize Administrator Accounts**:
    *   Runs the file [createAdmin.ts](file:///c:/Projects/TRS/server/src/scripts/createAdmin.ts) using:
        ```bash
        npm run create-admin
        ```
        This script removes any preexisting administrators with the default email and inserts a seeded credentials record (`bersinmail@gmail.com` with name `Bersin` and default login credentials). **Note**: Remember to update the defaults or modify the script database inputs prior to staging.
*   **Check Member Database State**:
    *   Examines MongoDB collection entities using [checkMembers.ts](file:///c:/Projects/TRS/server/src/scripts/checkMembers.ts):
        ```bash
        npx ts-node src/scripts/checkMembers.ts
        ```
*   **Validate Endpoint Operations**:
    *   Triggers mock API updates to double-check local port configurations using [testApiUpdate.ts](file:///c:/Projects/TRS/server/src/scripts/testApiUpdate.ts):
        ```bash
        npx ts-node src/scripts/testApiUpdate.ts
        ```

---

## 8. Security & Performance Configurations

1.  **Request Protection Mechanisms**:
    *   **Helmet.js**: Configures Secure HTTP headers protecting against common clickjacking, injection, and scripting attacks.
    *   **Express Rate Limit**: Imposes a global client limit of 100 requests per 15-minute window for overall backend safety.
    *   **Authentication Guard**: The login endpoint is protected by a separate limit of 5 requests per 15 minutes. Submission of recruitment registration forms is restricted to 3 requests per hour.
2.  **Memory & Payload Size Adjustments**:
    *   Default Express request limits restrict incoming request bodies to 1MB.
    *   To support members uploading full base64 images, body parsing thresholds for POST/PUT requests on `/api/members` endpoints are extended to **20MB** dynamically in [server.ts](file:///c:/Projects/TRS/server/src/server.ts#L64-L67).
3.  **Active CORS Matrix**:
    *   During deployment, endpoints are restricted to domains declared inside `CORS_ORIGIN` and `FRONT_URL` parameters.
    *   In non-production execution contexts (`process.env.NODE_ENV !== 'production'`), request headers originating from `localhost` or typical private network IP ranges are bypassed automatically to ease localized network debugging.
