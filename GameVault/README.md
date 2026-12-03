# GameVault — Gaming Library & Discovery Platform

A full-stack capstone starter built with React, Vite, Node.js, Express, MongoDB, JWT and the RAWG game API.

## Features
- Guest game discovery, search, genre/platform filters and game details
- Gamer registration, login and JWT-protected account
- Personal library with Playing, Completed, Backlog and Dropped statuses
- Wishlist
- Ratings and reviews
- Personal dashboard and statistics
- Admin-only game creation/deletion and user role management
- API documentation grouped by actor

## Requirements
- Node.js 18+
- npm
- MongoDB local installation or MongoDB Atlas database
- RAWG API key (optional; without it, the app still works with manually added games)

## Setup

### 1. Clone and install
```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd GameVault
```

Open two terminals.

### 2. Backend
```bash
cd backend
npm install
```
Create `backend/.env` from `.env.example` and set:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/gamevault
JWT_SECRET=replace_this_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
RAWG_API_KEY=your_rawg_api_key
```
Optionally insert six starter games:
```bash
npm run seed
```

Start:
```bash
npm run dev
```
API: `http://localhost:5000/api`

### 3. Frontend
```bash
cd frontend
npm install
```
Create `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```
Optionally insert six starter games:
```bash
npm run seed
```

Start:
```bash
npm run dev
```
Open `http://localhost:5173`.

## Create an admin
1. Register normally through the app.
2. In MongoDB, locate that user in the `users` collection.
3. Change `role` from `gamer` to `admin`.
4. Sign out and sign back in.

Never expose database credentials, JWT secrets or API keys in GitHub. `.env` files are ignored by Git.

## Project structure
```text
GameVault/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── README.md
```

## Actors and permissions
| Actor | Permissions |
|---|---|
| Guest | Browse, search and view game details and public reviews |
| Gamer | Guest permissions plus manage own library, wishlist, ratings, reviews and profile |
| Admin | Gamer permissions plus create/delete catalogue entries and change user roles |

## API documentation

Base URL: `http://localhost:5000/api`

All protected endpoints require:
`Authorization: Bearer <JWT_TOKEN>`

### Guest
| Method | Endpoint | Purpose | Auth |
|---|---|---|---|
| GET | `/health` | API health check | No |
| GET | `/games` | List/search/filter games | No |
| GET | `/games/:id` | Game details and reviews | No |
| GET | `/games/external/search?q=elden` | Search RAWG catalogue | No |

Example:
```http
GET /api/games?search=elden&genre=RPG&page=1
```
Response:
```json
{"success":true,"data":[{"_id":"...","title":"Elden Ring","genre":["RPG"]}],"pagination":{"page":1,"pages":1,"total":1}}
```

### Gamer
| Method | Endpoint | Purpose | Auth |
|---|---|---|---|
| POST | `/auth/register` | Create gamer account | No |
| POST | `/auth/login` | Login | No |
| GET | `/auth/me` | Current profile | Gamer |
| PUT | `/auth/me` | Update profile | Gamer |
| GET | `/library` | View own library | Gamer |
| POST | `/library` | Add/update library game | Gamer |
| DELETE | `/library/:gameId` | Remove from library | Gamer |
| GET | `/wishlist` | View wishlist | Gamer |
| POST | `/wishlist/:gameId` | Add to wishlist | Gamer |
| DELETE | `/wishlist/:gameId` | Remove from wishlist | Gamer |
| POST | `/games/:id/reviews` | Create/update own review | Gamer |
| DELETE | `/reviews/:id` | Delete own review | Gamer |
| GET | `/dashboard` | Personal statistics | Gamer |

Register request:
```json
{"name":"Alex Gamer","email":"alex@example.com","password":"Password123"}
```
Response:
```json
{"success":true,"message":"Account created","token":"<jwt>","user":{"id":"...","name":"Alex Gamer","email":"alex@example.com","role":"gamer"}}
```

Add to library request:
```json
{"status":"Playing","hoursPlayed":12}
```
Review request:
```json
{"rating":9,"comment":"Excellent world design and combat."}
```

### Admin
| Method | Endpoint | Purpose | Auth |
|---|---|---|---|
| POST | `/games` | Create catalogue game | Admin |
| DELETE | `/games/:id` | Delete catalogue game | Admin |
| GET | `/admin/users` | List users | Admin |
| PATCH | `/admin/users/:id/role` | Change user role | Admin |

Create game request:
```json
{"title":"Sample Game","description":"A sample entry","genre":["Adventure"],"platforms":["PC"],"coverImage":"https://example.com/cover.jpg","releaseDate":"2025-01-01"}
```

## Notes and limitations
- RAWG is an optional external catalogue source. Obtain an API key from the RAWG API documentation and configure it on the backend only.
- The RAWG API key must not be placed in frontend code.
- The application stores user-created library entries, wishlist items and reviews in MongoDB.
- This is a complete learning/capstone foundation. Before public production deployment, add rate limiting, email verification, password reset, stronger moderation, automated tests, logging and deployment secrets.
