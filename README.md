# VISHAL AI UNIVERSE

A responsive multi-page AI workspace starter with dark/light mode, separate tool pages, local generation history, an Express API, and server-side Gemini API integration.

## Requirements
- Node.js 20+ recommended
- npm

## Run locally
1. Extract the ZIP and open the project folder in a terminal.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Add your Gemini API key to `GEMINI_API_KEY` (leave blank to inspect the UI without live AI).
5. Run `npm run dev`.
6. Open `http://localhost:5173`.

The Vite app runs on port 5173 and the API on port 3001. Vite proxies `/api` to the API server.

## AI API setup
- Create a key in Google AI Studio: https://aistudio.google.com/app/apikey
- Put it in `.env` as `GEMINI_API_KEY=...`.
- Keep the key on the server. Never put it in frontend code or commit `.env`.

## Optional database/auth
Supabase client dependency and environment placeholders are included. Cloud sign-in and persistent database history are NOT wired in this starter yet. The current history is stored only in the browser's localStorage. Before public launch, implement Supabase Auth, database tables, row-level security, server-side rate limits, abuse protection, and spending limits.

## Current feature status
- Working: responsive dashboard, dark/light theme toggle, separate routes/pages, AI text generation API route, local history, settings guide.
- Setup required: live AI text generation (Gemini key).
- Not yet implemented: real image generation, user signup/login, cloud history, admin roles, subscription/billing, quotas, file uploads, production deployment.
- Image Studio is intentionally marked as requiring a real image provider. It does not show fake generated images.

## Security
- `.env` is ignored by Git.
- Never share API keys in screenshots, chat, or public repositories.
- Add rate limiting and per-user quotas before publishing the API publicly.
- Use a server-side provider key only. Do not expose secret keys through `VITE_` variables.
