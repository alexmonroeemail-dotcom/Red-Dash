# Red-Dash (Red Scarf — Ops Core, GPT-5 + Vercel)

## Files
- `index.html` — dashboard UI
- `api/run.js` — calls GPT-5 using `OPENAI_API_KEY`
- `api/stats.js` — returns basic stats (upgrade to KV for persistence)
- `api/cron.js` — endpoint for Vercel Cron Jobs

## Deploy
1. Push this repo to GitHub.
2. Import on Vercel.
3. In Vercel → Settings → Environment Variables, add:
   - `OPENAI_API_KEY` = your `sk-...`
   - *(optional)* `OPENAI_MODEL` (e.g., `gpt-5-thinking`)
   - *(optional)* `CRON_GUIDELINES`, `CRON_PROMPT`
4. In Vercel → Settings → **Cron Jobs**: path `/api/cron`, schedule `*/15 * * * *`.
5. Open your site URL to view the dashboard.
