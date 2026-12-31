# MediTrack frontend (React + Vite)

## Run
    npm install
    npm run dev

With no `VITE_API_URL`, data is sample data saved in this browser.

## Deploy on Vercel
Push to GitHub, import the repo in Vercel (framework: Vite). If this folder is inside a bigger repo, set Root Directory to it.
After the backend is on Render, add `VITE_API_URL` (no trailing slash) in Vercel and redeploy.

## API the backend must provide
| Method | Path | Body / returns |
|---|---|---|
| GET | /api/medicines | [{id, name, dosage, times:["09:00"], refills, note, createdAt}] |
| POST | /api/medicines | medicine without id and createdAt |
| DELETE | /api/medicines/:id | |
| GET | /api/doses | {"YYYY-MM-DD\|medicineId\|HH:MM": "taken" or "skipped"} |
| PUT | /api/doses | {key, status}; status null removes it |
| GET / PUT | /api/profile | profile object (see src/lib/sample.js) |

Allow your Vercel URL in the backend's CORS settings.

## Before storing real details
The app has no login yet. Add Supabase Auth and row level security, and send the user's token from src/lib/api.js.
Never put the Supabase service key in the frontend.
