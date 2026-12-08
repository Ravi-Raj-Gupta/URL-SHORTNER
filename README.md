# 🔗 URL Shortener
<a name="top"></a>

URL Shortener is a modern full-stack link management platform built with React 19, Vite, Tailwind CSS, TanStack Router, TanStack Query, Redux Toolkit, Node.js, Express 5, and MongoDB. The project combines a clean public URL shortener with a protected user dashboard, making it suitable for everyday link sharing as well as a strong full-stack portfolio project.

It is designed to provide a complete end-to-end URL shortening experience including anonymous link generation, custom short slugs, fast redirection, real-time click analytics, HttpOnly JWT cookie authentication, and personal URL management.

## ✨ Highlights
- 🔗 Instant anonymous URL shortening with 7-character NanoID links
- 🔐 Secure JWT authentication stored in HttpOnly cookies
- 📊 Protected dashboard for personal link management and click analytics
- 🎯 Custom short slug support for authenticated users
- 🗄️ MongoDB + Mongoose backend with atomic click increments
- ⚡ Modern React 19, TanStack Router & Query, and Express 5 architecture
- 🔗 Live demo: [URL Shortener — Live Demo](https://url-shortner-blond-ten.vercel.app) (Hosted on Vercel)

---

## 🌐 Live Demo

🚀 Experience the app live: [URL Shortener — Live Demo](https://url-shortner-blond-ten.vercel.app)

⚙️ Backend API: [URL Shortener — Render API](https://url-shortner-9ram.onrender.com)

Notes:
- ⚡ Anonymous URL shortening works right from the home page; register or log in on `/auth` to create custom slugs and view your URLs in `/dashboard`.
- ⏳ The backend API runs on Render's free tier, so the first request after idle sleep may take ~30–50 seconds to wake up.

---

## 📖 Overview

URL Shortener is built as a production-style full-stack web application where the React frontend (`FRONTEND/`) and Express REST API (`BACKEND/`) live cleanly side by side in a single cohesive repository. The backend follows a modular `Controller → Service → DAO → Model` architecture, making it easy to extend with new features like link expiration, QR code generation, custom domains, and detailed referrer analytics.

### What this project includes
- 🔗 Public landing page for instant URL shortening without signing in
- 🎯 Custom short slug creation available to authenticated users
- 🔐 User registration, login, and logout backed by HttpOnly JWT cookies and `bcryptjs`
- 🛡️ Protected `/dashboard` route guarded by TanStack Router `beforeLoad` authentication checks
- 📊 User URL management table with click counters and one-click copy
- 🔄 Automatic 30-second background polling for live click count updates
- ⚡ Fast `GET /:id` redirection with atomic MongoDB `$inc` click tracking
- 🌐 Production-ready CORS, cross-site cookie support, and Vercel SPA routing

---

## 🎯 Why this project exists

This project was created to showcase a clean, layered full-stack architecture using modern React and Node.js tools. It demonstrates how a production-ready web app can be structured with:
- 🎨 a responsive React + Tailwind CSS frontend
- 🔄 predictable client and server state management (Redux Toolkit + TanStack Query)
- 🛡️ route-level authentication guards (TanStack Router)
- 🧩 a layered Express REST API (`Routes → Controllers → Services → DAOs → Models`)
- 🔐 secure JWT cookie authentication and password hashing
- ⚡ MongoDB indexing and atomic updates

It can be used as:
- 💼 a full-stack portfolio project
- 🚀 a ready-to-deploy URL shortening service
- 🧱 a clean foundation for building a larger link analytics platform

---

## 🚀 Features

### Public & User Features
- 🏠 Clean landing page for shortening any URL in one click
- ✂️ Automatic 7-character unique short ID generation powered by `nanoid`
- 🎯 Optional custom slug input unlocked for authenticated users
- 📋 One-click copy to clipboard with instant visual feedback
- ⚡ Instant `302` redirection when visiting any shortened link

### Authentication Features
- 📝 User registration and login forms with inline validation and error handling
- 🔐 Email and password authentication with `bcryptjs` hashing
- 🍪 Stateless 1-hour JWT tokens stored in `HttpOnly` cookies (`accessToken`)
- 🛡️ Two-tier middleware: optional `attachUser` for `/api/create` and strict `authMiddleware` for protected endpoints
- 🚪 Logout endpoint clearing the `accessToken` cookie

### Dashboard & Analytics Features
- 📊 Protected `/dashboard` workspace displaying all URLs created by the logged-in user
- 🔢 Real-time click counter per shortened URL
- 🔄 Automatic 30-second refetching via TanStack Query (`refetchInterval: 30000`)
- ⚡ Immediate query invalidation (`queryClient.invalidateQueries`) when a new short link is created

### Backend & Reliability Features
- 🧩 Layered separation of routes, controllers, services, DAOs, and Mongoose models
- 🚨 Centralized async error handling (`wrapAsync`) and custom operational error classes (`AppError`, `ConflictError`, `NotFoundError`, `BadRequestError`, `UnauthorizedError`)
- 🌐 Dynamic comma-separated `FRONTEND_URL` CORS allowlist with `credentials: true`
- 🔒 Environment-aware cross-site cookie flags (`sameSite: "none"` + `secure: true` in production HTTPS)

---

## 🛠️ Tech Stack

### 🎨 Frontend
- ⚛️ React 19 (`^19.1.0`)
- ⚡ Vite 6 (`^6.3.5`)
- 🎨 Tailwind CSS v4 (`@tailwindcss/vite ^4.1.5`)
- 🧭 TanStack Router (`@tanstack/react-router ^1.120.3`)
- 🔄 TanStack React Query (`@tanstack/react-query ^5.75.5`)
- 📦 Redux Toolkit (`^2.8.1`) & React Redux (`^9.2.0`)
- 🌐 Axios (`^1.9.0`)
- 🧹 ESLint 9 (`^9.25.0`)

### ⚙️ Backend / API
- 🟢 Node.js (ES Modules `"type": "module"`)
- 🚀 Express 5 (`^5.1.0`)
- 🍃 MongoDB & Mongoose (`^8.1.0`)
- 🔑 JSON Web Token (`jsonwebtoken ^9.0.2`)
- 🆔 NanoID (`^5.1.5`)

### 🔒 Security & Utility Libraries
- 🔐 `bcryptjs` (`^3.0.2`)
- 🍪 `cookie-parser` (`^1.4.7`)
- 🌍 `cors` (`^2.8.5`)
- ⚙️ `dotenv` (`^16.5.0`)
- 🔁 `nodemon` (`^3.1.10`)

### ☁️ Hosting & Deployment
- ▲ Vercel (`FRONTEND/` with `vercel.json` SPA rewrites)
- 🖥️ Render (`BACKEND/` Express Web Service)
- 🍃 MongoDB Atlas (Cloud MongoDB database)

---

## 🏗️ Architecture

URL Shortener follows a clean decoupled client-server architecture inside a single repository:

- ⚛️ The frontend (`FRONTEND/`) is a React 19 SPA built with Vite, Tailwind CSS, TanStack Router, TanStack Query, and Redux Toolkit.
- 🌐 Client API calls flow through a shared Axios instance (`axiosInstance.js`) configured with `VITE_API_URL`, `withCredentials: true`, and a centralized response error interceptor.
- 🧩 The backend (`BACKEND/`) is an Express 5 REST API organized into **Routes → Controllers → Services → DAOs → Models**.
- 🍃 Database persistence and atomic click increments are handled via Mongoose ODM on MongoDB.
- 🍪 Authentication uses JWTs signed on the server and transported via `HttpOnly` cookies.

Separating `FRONTEND/` and `BACKEND/` into distinct directories allows independent deployment to Vercel and Render while keeping the entire project easy to navigate and maintain in one repository.

---

## 📁 Project Structure

```text
.
├── BACKEND/
│   ├── .env.example                    # Backend environment variables template
│   ├── .gitignore                      # Ignores node_modules and .env
│   ├── app.js                          # Express app entry point, CORS, middleware & routes
│   ├── package.json
│   └── src/
│       ├── config/
│       │   ├── config.js               # Dynamic HttpOnly cookie configuration
│       │   └── monogo.config.js        # MongoDB connection setup
│       ├── controller/
│       │   ├── auth.controller.js      # Register, login, logout, and /me handlers
│       │   ├── short_url.controller.js # Shorten URL and redirect handlers
│       │   └── user.controller.js      # Fetch logged-in user's URLs
│       ├── dao/
│       │   ├── short_url.js            # Short URL DB queries & duplicate-key handling
│       │   └── user.dao.js             # User & user-URL DB queries
│       ├── middleware/
│       │   └── auth.middleware.js      # Strict JWT cookie route protection
│       ├── models/
│       │   ├── short_url.model.js      # shortUrl Mongoose schema
│       │   └── user.model.js           # User Mongoose schema + bcrypt hooks
│       ├── routes/
│       │   ├── auth.routes.js          # /api/auth/* routes
│       │   ├── short_url.route.js      # /api/create route
│       │   └── user.routes.js          # /api/user/* routes
│       ├── services/
│       │   ├── auth.service.js         # Registration, login & JWT signing logic
│       │   └── short_url.service.js    # NanoID and custom slug creation logic
│       └── utils/
│           ├── attachUser.js           # Non-blocking global JWT user attachment
│           ├── errorHandler.js         # Custom AppError classes & error middleware
│           ├── helper.js               # NanoID generator, JWT sign & verify helpers
│           └── tryCatchWrapper.js      # wrapAsync controller error wrapper
├── FRONTEND/
│   ├── .env.example                    # Frontend environment variables template
│   ├── .gitignore                      # Ignores node_modules, dist, and .env
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── vercel.json                     # SPA rewrite rule for Vercel client routing
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx                    # Redux Provider, QueryClientProvider & RouterProvider
│       ├── RootLayout.jsx              # Root layout (NavBar + <Outlet />)
│       ├── index.css                   # Tailwind CSS entry
│       ├── api/
│       │   ├── shortUrl.api.js         # POST /api/create API call
│       │   └── user.api.js             # Auth & user URLs API calls
│       ├── components/
│       │   ├── LoginForm.jsx           # Login form dispatching Redux auth state
│       │   ├── NavBar.jsx              # Top navigation bar
│       │   ├── RegisterForm.jsx        # User registration form
│       │   ├── UrlForm.jsx             # URL shortener + optional custom slug form
│       │   └── UserUrl.jsx             # User URLs table, clicks & copy button
│       ├── pages/
│       │   ├── AuthPage.jsx            # Login / Register toggle page
│       │   ├── DashboardPage.jsx       # Authenticated dashboard page
│       │   └── HomePage.jsx            # Public landing page
│       ├── routing/
│       │   ├── routeTree.js            # Root route tree
│       │   ├── homepage.js             # '/' route
│       │   ├── auth.route.js           # '/auth' route
│       │   └── dashboard.js            # '/dashboard' protected route (beforeLoad: checkAuth)
│       ├── store/
│       │   ├── store.js                # Redux Toolkit store
│       │   └── slice/
│       │       └── authSlice.js        # auth slice (user, isAuthenticated, login, logout)
│       └── utils/
│           ├── axiosInstance.js        # Axios instance with VITE_API_URL & interceptors
│           └── helper.js               # checkAuth route guard using QueryClient & Redux
└── README.md
```

---

## 🗄️ Database Design

The database schemas are defined using Mongoose in [BACKEND/src/models](BACKEND/src/models) and backed by MongoDB.

### Core Database Schema

#### 1. 👤 Users and Authentication (`user.model.js`)
- 🏷️ `name` → user's full name (`String`, required)
- 📧 `email` → unique email address (`String`, required, `unique: true`)
- 🔒 `password` → hashed password (`String`, required, `select: false`)
- 🖼️ `avatar` → profile avatar URL (`String`, defaults to Gravatar MP URL)

#### 2. 🔗 Shortened URLs and Analytics (`short_url.model.js`)
- 🌐 `full_url` → original destination URL (`String`, required)
- ✂️ `short_url` → unique 7-char NanoID or custom slug (`String`, required, `unique: true`, `index: true`)
- 📊 `clicks` → total redirect count (`Number`, required, `default: 0`)
- 👤 `user` → optional reference to the creator (`ObjectId`, `ref: "User"`)

### 🔗 Relationships Overview
- 👤 One `User` can own many `shortUrl` records
- 🔗 A `shortUrl` record can belong to a `User` (authenticated creation) or have no `user` reference (anonymous creation)

### Example Schema Flow
```text
User -> shortUrl (1:N, optional for guest links)
shortUrl.short_url (unique index) -> GET /:id -> $inc { clicks: 1 } -> redirect(full_url)
```

---

## 🌐 API Endpoints

The backend REST API is implemented in [BACKEND/app.js](BACKEND/app.js) and [BACKEND/src/routes](BACKEND/src/routes).

### 🔐 Authentication Endpoints (`/api/auth`)
- 📝 `POST /api/auth/register` → register a new user and set `accessToken` cookie
- 🔑 `POST /api/auth/login` → authenticate user and set `accessToken` cookie
- 🚪 `POST /api/auth/logout` → clear `accessToken` cookie
- 👤 `GET /api/auth/me` → fetch current authenticated user (protected by `authMiddleware`)

### 🔗 URL Shortening & Redirection Endpoints
- ✂️ `POST /api/create` → shorten a URL (generates 7-char NanoID, or uses custom `slug` when logged in via `attachUser`)
- ⚡ `GET /:id` → atomically increment `clicks` and redirect (`302`) to `full_url`

### 📊 User Endpoints (`/api/user`)
- 📋 `POST /api/user/urls` → fetch all shortened URLs belonging to the authenticated user (protected by `authMiddleware`)

### Example request
```bash
curl -X POST https://url-shortner-9ram.onrender.com/api/create \
  -H "Content-Type: application/json" \
  -d '{"url":"https://example.com"}'
```

---

## 🔐 Authentication and Security

Authentication is handled via JWTs stored in `HttpOnly` cookies, configured in [BACKEND/src/config/config.js](BACKEND/src/config/config.js), [BACKEND/src/middleware/auth.middleware.js](BACKEND/src/middleware/auth.middleware.js), and [BACKEND/src/utils/attachUser.js](BACKEND/src/utils/attachUser.js).

### 🔑 Authentication Methods
- 📧 Email and password registration and login
- 🍪 Persistent cookie-based session verification via `/api/auth/me`

### ⚙️ How Authentication Works
1. Users register or log in through `/api/auth/register` or `/api/auth/login`.
2. Passwords are automatically hashed in `userSchema.pre("save")` using `bcryptjs` (10 salt rounds).
3. `signToken` generates a JWT signed with `JWT_SECRET` (`expiresIn: "1h"`).
4. The server sets the JWT inside an `HttpOnly` cookie (`accessToken`) using `getCookieOptions()`.
5. On every incoming request, `attachUser` checks for `accessToken` and attaches `req.user` if valid; protected routes additionally enforce `authMiddleware` and return `401 Unauthorized` if unauthenticated.
6. On the frontend, navigating to `/dashboard` triggers `checkAuth` in `beforeLoad`, which validates `/api/auth/me` via TanStack Query, updates Redux (`login(user)`), or redirects guests to `/auth`.

### 🛡️ Two-Tier Access Control
The app separates guest access from authenticated access:
- 👤 `Guest (Unauthenticated)` → can shorten URLs anonymously on `/` and follow any `/:id` short link
- 🔐 `Authenticated User` → can create custom slugs, access `/dashboard`, and view/manage all their created URLs and click counts

### 🔒 Security Practices
- 🙈 Passwords have `select: false` in Mongoose and are stripped in `userSchema.set('toJSON')` along with `__v`
- 🗝️ Sensitive configuration (`MONGO_URI`, `JWT_SECRET`, `FRONTEND_URL`) is loaded from environment variables and gitignored
- 🍪 Cookies are `HttpOnly` (`maxAge: 1 hour`) and automatically switch to `secure: true` + `sameSite: "none"` in production HTTPS
- 🛡️ `app.set("trust proxy", 1)` ensures secure cookie handling behind reverse proxies like Render
- 🚫 Duplicate emails and duplicate short slugs are rejected cleanly with `409 ConflictError`

### 🚨 Security Considerations for Production
- 🔒 Keep `BACKEND/.env` and `FRONTEND/.env` private and never commit secrets
- 🔑 Use a strong, random `JWT_SECRET` in production
- 🌐 Restrict `FRONTEND_URL` on Render to your exact Vercel origin(s)
- 🍃 Configure MongoDB Atlas network access and database user permissions carefully

---

## ✂️ URL Shortening and Redirect Flow

### 🔗 URL Shortening flow
The shortening UI is implemented in [FRONTEND/src/components/UrlForm.jsx](FRONTEND/src/components/UrlForm.jsx) and [FRONTEND/src/components/UserUrl.jsx](FRONTEND/src/components/UserUrl.jsx).

- 🌐 Guests submit a URL to `POST /api/create` and receive a 7-character NanoID short link (`APP_URL + shortUrl`)
- 🎯 Logged-in users also see the optional **Custom URL** (`customSlug`) field
- 🔄 On success, TanStack Query invalidates `['userUrls']` so the dashboard table updates immediately
- 📋 `UserUrl.jsx` builds shareable links dynamically using `API_BASE_URL` (`VITE_API_URL`) and provides one-click copy

### 📊 Redirection and Click Tracking flow
1. A visitor opens `GET /:id` on the backend (`https://url-shortner-9ram.onrender.com/<id>`)
2. `getShortUrl` executes `findOneAndUpdate({ short_url: id }, { $inc: { clicks: 1 } })` in MongoDB
3. If no matching record exists, `redirectFromShortUrl` throws an error handled by `errorHandler`
4. Otherwise, Express responds with a `302` redirect to `url.full_url`
5. Logged-in users see updated click counts automatically in `/dashboard` (refetched every 30 seconds)

### 📂 Important flow files
- 📄 [BACKEND/src/controller/short_url.controller.js](BACKEND/src/controller/short_url.controller.js)
- 📄 [BACKEND/src/services/short_url.service.js](BACKEND/src/services/short_url.service.js)
- 📄 [BACKEND/src/dao/short_url.js](BACKEND/src/dao/short_url.js)
- 📄 [FRONTEND/src/components/UrlForm.jsx](FRONTEND/src/components/UrlForm.jsx)
- 📄 [FRONTEND/src/components/UserUrl.jsx](FRONTEND/src/components/UserUrl.jsx)

---

## 🔐 Environment Variables

Create a `.env` file inside `BACKEND/` and another `.env` file inside `FRONTEND/`.

### Backend (`BACKEND/.env`)
```env
# Database
MONGO_URI=mongodb://localhost:27017/url-shortner

# Server & Redirect Base URL (keep trailing '/')
APP_URL=http://localhost:3000/

# Allowed Frontend Origin(s) for CORS (comma-separated, no trailing '/')
FRONTEND_URL=http://localhost:5173

# JWT Secret
JWT_SECRET=your_super_secret_key_here

# Server Port & Environment
PORT=3000
NODE_ENV=development
```

### Frontend (`FRONTEND/.env`)
```env
# Backend API Base URL (no trailing '/')
VITE_API_URL=http://localhost:3000
```

### 📋 Variable descriptions
- 🍃 `MONGO_URI` → MongoDB connection string (local MongoDB or MongoDB Atlas SRV URI)
- 🔗 `APP_URL` → Backend public base URL with trailing `/` used to construct returned `shortUrl` values
- 🌐 `FRONTEND_URL` → Allowed CORS origin(s) for Express (`cors`), e.g. `https://url-shortner-blond-ten.vercel.app`
- 🔑 `JWT_SECRET` → Secret key used by `jsonwebtoken` to sign and verify `accessToken`
- 🔌 `PORT` → HTTP port for Express (defaults to `3000`; automatically injected by Render)
- ⚙️ `NODE_ENV` → Set to `production` in deployment to enable `secure: true` and `sameSite: "none"` cookies
- 🖥️ `VITE_API_URL` → Backend URL baked into the Vite frontend bundle at build time

### Example setup
For local development using a local MongoDB instance:

```env
# BACKEND/.env
MONGO_URI=mongodb://localhost:27017/url-shortner
APP_URL=http://localhost:3000/
FRONTEND_URL=http://localhost:5173
JWT_SECRET=local_dev_secret
PORT=3000
```

```env
# FRONTEND/.env
VITE_API_URL=http://localhost:3000
```

> Make sure `.env` files are never committed to GitHub. Both `BACKEND/.gitignore` and `FRONTEND/.gitignore` already ignore `.env`.

---

## ⚙️ Installation and Setup

Follow these steps to run the project locally:

### 1. Prerequisites
Make sure you have installed:
- Node.js 18 or higher
- MongoDB (local server or MongoDB Atlas)
- npm

### 2. Clone the project
```bash
git clone https://github.com/Ravi-Raj-Gupta/URL-SHORTNER.git
cd URL-SHORTNER
```

### 3. Install backend dependencies
```bash
cd BACKEND
npm install
```

### 4. Create backend environment file
Create `BACKEND/.env` using [BACKEND/.env.example](BACKEND/.env.example) as a template and fill in `MONGO_URI`, `APP_URL`, `FRONTEND_URL`, and `JWT_SECRET`.

### 5. Install frontend dependencies
Open a second terminal from the project root:
```bash
cd FRONTEND
npm install
```

### 6. Create frontend environment file
Create `FRONTEND/.env` using [FRONTEND/.env.example](FRONTEND/.env.example) and set:
```env
VITE_API_URL=http://localhost:3000
```

### 7. Start the backend server
```bash
cd BACKEND
npm run dev
```

### 8. Start the frontend app
```bash
cd FRONTEND
npm run dev
```

Open your browser at:
```text
http://localhost:5173
```

---

## ▶️ Running the Project

### Development mode

Backend (`BACKEND/`):
```bash
npm run dev
```

Frontend (`FRONTEND/`):
```bash
npm run dev
```

Open your browser at:
```text
http://localhost:5173
```

### Production build

Frontend (`FRONTEND/`):
```bash
npm run build
npm run preview
```

Backend (`BACKEND/`):
```bash
npm start
```

### Linting

Frontend (`FRONTEND/`):
```bash
npm run lint
```

---

## 🚀 Deployment Notes

This project is deployed using **Vercel** (frontend), **Render** (backend), and **MongoDB Atlas** (database):

- ▲ **Frontend (Vercel)**: Set **Root Directory** to `FRONTEND`, Framework Preset to `Vite`, and configure `VITE_API_URL=https://url-shortner-9ram.onrender.com` in Environment Variables (`FRONTEND/vercel.json` handles SPA route rewrites).
- 🖥️ **Backend (Render)**: Set **Root Directory** to `BACKEND`, Build Command to `npm install`, Start Command to `npm start`, and configure `MONGO_URI`, `JWT_SECRET`, `APP_URL=https://url-shortner-9ram.onrender.com/`, `FRONTEND_URL=https://url-shortner-blond-ten.vercel.app`, and `NODE_ENV=production`.
- 🍃 **Database (MongoDB Atlas)**: Allow access from Render's IPs (or `0.0.0.0/0`) under **Network Access**.

---

## 💡 Development Notes

The project is structured to stay clean and easy to extend. Strong design choices include:
- 🧩 strict layering in the backend (`Routes → Controllers → Services → DAOs → Models`)
- 🔄 clean separation of server cache (TanStack Query) and client auth state (Redux Toolkit)
- 🛡️ route-level protection via TanStack Router `beforeLoad`
- 🌐 centralized Axios configuration and error interception
- ⚙️ environment-driven URLs and cookie security settings for seamless local and cloud runs

---

## 🤝 Contributing

Contributions are welcome. If you want to contribute:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Commit and push your branch
5. Open a pull request

---

## 📝 License

This project is licensed under the ISC License - see the `BACKEND/package.json` file for details.

---

## 👨‍💻 Author

Ravi Raj Gupta - Full Stack Developer

---

## 📞 Support

For support, email [ravirajgupta383@gmail.com](mailto:ravirajgupta383@gmail.com) or open an issue in the repository.

---

## 🙏 Acknowledgments

- 🍃 MongoDB & Mongoose for database persistence and atomic counters
- 🚀 Express.js for the REST API framework
- 🧭 TanStack Router & TanStack Query for routing and server-state caching
- 📦 Redux Toolkit for client-side auth state management
- 🎨 Tailwind CSS and ⚡ Vite for fast UI development and bundling
- ▲ Vercel and 🖥️ Render for seamless frontend and backend hosting

---
**Last Updated:** December 9, 2026
**Version:** 1.0.0

---

<h2 align="center">Built with ❤️ by Ravi Raj Gupta 🚀</h2>

<p align="center">
  <a href="#top">⬆️ back to top</a>
</p>
