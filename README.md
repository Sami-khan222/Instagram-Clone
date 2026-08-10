# PixGram — Mini Instagram Clone (MERN Stack)

A full-stack, production-ready Instagram-inspired social media application built with the MERN stack (MongoDB, Express, React, Node.js).

## Overview

PixGram lets users register, build a profile, upload photos, follow other users, like and comment on posts, and search the community — all wrapped in a clean, Instagram-inspired, mobile-first UI.

## Features

- **Authentication** — JWT-based register/login/logout, persisted sessions, protected routes
- **Profiles** — editable name, username, bio, and avatar (Cloudinary-hosted)
- **Posts** — image upload with caption, edit caption, delete own post
- **Feed** — paginated, infinite-scrolling, latest-first home feed
- **Likes** — like/unlike with optimistic UI updates
- **Comments** — add/delete comments on posts
- **Follow system** — follow/unfollow with live follower/following counts
- **Real-time chat** — 1:1 direct messages via Socket.IO, with online status, typing indicators, and unread badges
- **Search** — debounced user search by username or name
- **Polished UI** — skeleton loaders, toasts, empty states, responsive navbar (desktop nav + mobile bottom bar)

## Screenshots

_Add screenshots of the Home feed, Profile page, and Create Post screen here after your first run._

```
docs/screenshots/home.png
docs/screenshots/profile.png
docs/screenshots/create-post.png
```

## Tech Stack

**Frontend:** React 19, Vite, Tailwind CSS, React Router DOM, Axios, React Hook Form, React Hot Toast, Context API, lucide-react, Socket.IO Client

**Backend:** Node.js, Express.js, MongoDB Atlas, Mongoose, JWT, bcryptjs, Multer, Cloudinary, express-validator, Socket.IO

**Deployment:** Frontend → Vercel · Backend → Render · Database → MongoDB Atlas · Images → Cloudinary

## Folder Structure

```text
instagram-clone/
├── backend/
│   └── src/
│       ├── config/        # DB + Cloudinary configuration
│       ├── controllers/   # Route handler logic
│       ├── middleware/    # Auth, upload, error handling
│       ├── models/        # Mongoose schemas (User, Post, Comment)
│       ├── routes/        # Express routers
│       ├── services/      # Cloudinary helper functions
│       ├── utils/         # ApiError, ApiResponse, asyncHandler, token utils
│       ├── validators/    # express-validator rule sets
│       ├── app.js
│       └── server.js
└── frontend/
    └── src/
        ├── components/    # Reusable UI (Navbar, PostCard, Skeletons, etc.)
        ├── context/       # AuthContext, PostContext
        ├── hooks/         # useAuth, usePosts
        ├── layouts/       # MainLayout
        ├── pages/         # Login, Register, Home, Profile, etc.
        ├── services/      # Axios API wrappers
        ├── utils/         # formatRelativeTime
        ├── App.jsx
        └── main.jsx
```

## Installation

### Prerequisites
- Node.js 18+
- A MongoDB Atlas account (or local MongoDB instance)
- A Cloudinary account

### 1. Clone and install

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Configure environment variables

Copy the example env files and fill in your own values.

```bash
cd backend
cp .env.example .env

cd ../frontend
cp .env.example .env
```

### 3. Run in development

```bash
# Terminal 1 — backend (http://localhost:5000)
cd backend
npm run dev

# Terminal 2 — frontend (http://localhost:5173)
cd frontend
npm run dev
```

## Environment Variables

### Backend (`backend/.env`)

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=7d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### Frontend (`frontend/.env`)

```env
VITE_API_URL=http://localhost:5000/api
```

## MongoDB Atlas Setup

1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. Under **Database Access**, create a user with a username/password.
3. Under **Network Access**, allow your IP (or `0.0.0.0/0` for development).
4. Click **Connect → Drivers**, copy the connection string, and paste it into `MONGO_URI` in `backend/.env`, replacing `<password>` with your database user's password.

## Cloudinary Setup

1. Sign up at [cloudinary.com](https://cloudinary.com).
2. From your Cloudinary Dashboard, copy the **Cloud Name**, **API Key**, and **API Secret**.
3. Paste them into `backend/.env` as `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET`.
4. No manual upload preset configuration is required — the backend uploads directly via the Cloudinary Node SDK using memory-buffered files from Multer.

## API Documentation

### Auth
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register a new user |
| POST | `/api/auth/login` | Public | Log in |
| GET | `/api/auth/me` | Private | Get current user |
| POST | `/api/auth/logout` | Private | Log out |

### Users
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/users/:username` | Public | Get a user's profile |
| PUT | `/api/users/profile` | Private | Update own profile (multipart, field `avatar`) |
| GET | `/api/users/search?q=` | Public | Search users by name/username |
| POST | `/api/users/:id/follow` | Private | Follow a user |
| POST | `/api/users/:id/unfollow` | Private | Unfollow a user |

### Posts
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/posts` | Private | Create a post (multipart, field `image`) |
| GET | `/api/posts?page=&limit=` | Public | Paginated home feed |
| GET | `/api/posts/:id` | Public | Post details + comments |
| GET | `/api/posts/user/:userId` | Public | All posts by a user |
| PUT | `/api/posts/:id` | Private | Update own post's caption |
| DELETE | `/api/posts/:id` | Private | Delete own post |
| POST | `/api/posts/:id/like` | Private | Like a post |
| POST | `/api/posts/:id/unlike` | Private | Unlike a post |
| POST | `/api/posts/:id/comment` | Private | Add a comment |

### Comments
| Method | Endpoint | Access | Description |
|---|---|---|---|
| DELETE | `/api/comments/:id` | Private | Delete own comment |

### Chat
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/chat/conversations` | Private | List conversations with last message + unread count |
| POST | `/api/chat/conversations/:userId` | Private | Get or create a 1:1 conversation with a user |
| GET | `/api/chat/conversations/:id/messages?page=` | Private | Paginated message history (marks messages as read) |
| POST | `/api/chat/conversations/:id/messages` | Private | Send a message (also emitted live over Socket.IO) |

**Real-time events (Socket.IO, same JWT used for REST auth via `socket.handshake.auth.token`):**
| Event | Direction | Payload |
|---|---|---|
| `joinConversation` | client → server | `conversationId` |
| `leaveConversation` | client → server | `conversationId` |
| `typing` / `stopTyping` | client ↔ server | `{ conversationId }` |
| `newMessage` | server → client | populated message document |
| `userOnline` / `userOffline` | server → client | `{ userId }` |

All responses follow the shape:
```json
{ "success": true, "data": { ... }, "message": "..." }
```

## Deployment Instructions

### Backend → Render
1. Push the `backend/` folder to a GitHub repo.
2. On [Render](https://render.com), create a **New Web Service** pointing at that repo.
3. Build command: `npm install` · Start command: `npm start`.
4. Add all backend `.env` variables under Render's **Environment** tab (set `CLIENT_URL` to your deployed Vercel URL and `NODE_ENV=production`).

### Frontend → Vercel
1. Push the `frontend/` folder to a GitHub repo (or the same monorepo, setting the root directory to `frontend`).
2. On [Vercel](https://vercel.com), import the repo as a Vite project.
3. Add `VITE_API_URL` pointing to your deployed Render backend, e.g. `https://your-api.onrender.com/api`.
4. Deploy.

### Database → MongoDB Atlas
Already cloud-hosted — just ensure Render's outbound IPs are allowed under Atlas **Network Access** (or use `0.0.0.0/0`).

## Future Improvements

- Real-time notifications for likes/comments/follows (chat notifications already implemented)
- Group chats / multi-participant conversations
- Stories feature with 24-hour expiry
- Post image carousels (multi-photo posts)
- Explore/discover page with trending posts
- Rate limiting and refresh-token rotation for hardened security
- Automated test suite (Jest + Supertest for backend, Vitest + RTL for frontend)

---

Built as a learning/reference project. Not affiliated with Instagram or Meta.
