# NumGuessing

A beginner-friendly number guessing game with a vanilla HTML/CSS/JavaScript client and Node.js/Express/MongoDB backend.

## Features
- Register and login with JWT authentication
- Profile view and update (name, email, optional password)
- Number guessing game (1–100, 10 attempts)
- Save completed game results
- Game history and score summary
- Logout

## Requirements
- Node.js 18+
- MongoDB Atlas account or local MongoDB
- VS Code (optional)

## Setup

### 1. Backend
```powershell
cd server
npm install
```
Copy `.env.example` to `.env`, then set `MONGO_URI` and a long random `JWT_SECRET`.

Start:
```powershell
npm run dev
```
API runs at `http://localhost:5000`.

### 2. Frontend
Open another terminal:
```powershell
cd client
npx live-server --port=5500
```
Open `http://127.0.0.1:5500`.

If your frontend URL differs, update `CLIENT_URL` in `server/.env` to match it exactly.

## API routes

| Method | Endpoint | Auth |
|---|---|---|
| POST | `/api/auth/register` | No |
| POST | `/api/auth/login` | No |
| POST | `/api/auth/logout` | Yes (client clears token; JWT is stateless) |
| GET | `/api/user/profile` | Yes |
| PUT | `/api/user/profile` | Yes |
| POST | `/api/score/save` | Yes |
| GET | `/api/score/history` | Yes |
| GET | `/api/score/summary` | Yes |

## Important security note
This learning version sends the result from the browser to the API. A user can manipulate browser requests, so do not use these scores for prizes or a public competitive leaderboard. For production, create server-managed game sessions and validate every guess on the server. Also consider secure HTTP-only cookies, email verification, rate limiting, and requiring the current password for password changes.
