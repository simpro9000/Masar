# Masar (مسار)

Free bilingual monthly goals tracker. Static frontend on Netlify, Supabase (Auth + Postgres) as the only backend.

- `site/` — everything Netlify publishes (landing, login, onboarding, legal pages, `app.html` = the app at `/app`)
- `supabase/migrations/` — SQL you run in the Supabase SQL Editor, in order
- `netlify.toml` — publish directory = `site`

Before the first deploy: edit `site/assets/supabase-config.js` (Project URL + publishable key). See the guide (docx) for the full steps.
