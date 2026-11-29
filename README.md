# Vipasha Kushwaha: Portfolio (React + Tailwind + Node/Express + MongoDB)

```
client/   React (Vite) + Tailwind frontend
server/   Express API + MongoDB (contact messages, projects)
```

## Run locally
Needs Node 18+ and MongoDB (local, or free MongoDB Atlas).

```bash
# 1) Backend
cd server
npm install
cp .env.example .env        # put your MONGODB_URI inside
npm run seed                # one time: adds projects to MongoDB
npm run dev                 # http://localhost:5000

# 2) Frontend (new terminal)
cd client
npm install
npm run dev                 # http://localhost:5173
```
The site also works without the backend (it falls back to `client/src/data.js`), but the contact form needs the API.

## What to change where
| I want to change... | Edit |
|---|---|
| Name, intro, links, email, skills, education, stats | `client/src/data.js` |
| Resume PDF | replace `client/public/Vipasha_Kushwaha_Resume.pdf` (same file name) |
| Photo | replace `client/public/images/me.png` (transparent PNG, black & white looks best) |
| Add or edit a project | `server/seed.js` (then `npm run seed`) and the fallback list in `client/src/data.js`; project images go in `client/public/images/` |
| Accent color (lime) | `client/src/index.css` (`--color-lime`, `--color-limed`) |
| Layout / sections | `client/src/App.jsx` |

Contact messages are saved in the `messages` collection (view them in MongoDB Atlas or Compass).

## Deploy (all free tiers)
1. **MongoDB Atlas**: create a free cluster and copy the connection string.
2. **Backend on Render**: root directory `server`, build `npm install`, start `npm start`. Env vars: `MONGODB_URI`, `CLIENT_URL` (your frontend URL). Run `npm run seed` once.
3. **Frontend on Vercel/Netlify**: root directory `client`, build `npm run build`, output `dist`. Env var: `VITE_API_URL` = your Render URL.
