# TrustCode Landing Page

A single-page marketing site for TrustCode — security scanning for AI-generated applications. Waitlist signups are stored in [Supabase](https://supabase.com/).

## Run locally

```bash
npx serve .
```

Then visit `http://localhost:3000`.

---

## Supabase setup (step by step)

### Step 1: Create a Supabase account and project

1. Go to [https://supabase.com](https://supabase.com) and sign up (or log in).
2. Click **New project**.
3. Choose your organization, enter a **Project name** (e.g. `trustcode`).
4. Set a strong **Database password** and save it somewhere safe.
5. Pick a **Region** close to your users.
6. Click **Create new project** and wait ~2 minutes for provisioning.

### Step 2: Create the waitlist table

1. In your Supabase project, open **SQL Editor** in the left sidebar.
2. Click **New query**.
3. Copy the entire contents of [`supabase/schema.sql`](supabase/schema.sql) and paste it into the editor.
4. Click **Run** (or press Ctrl+Enter).
5. Confirm success — you should see “Success. No rows returned.”

This creates the `waitlist_signups` table with Row Level Security so anonymous visitors can **insert only** (no one can read emails from the browser).

### Step 3: Get your API credentials

1. Go to **Project Settings** (gear icon) → **API**.
2. Copy these two values:
   - **Project URL** (e.g. `https://abcdefgh.supabase.co`)
   - **anon public** key under **Project API keys**

> The anon key is safe to use in the browser. RLS policies restrict what it can do.

### Step 4: Configure the frontend

1. Copy the example config file:

   ```bash
   cp js/config.example.js js/config.js
   ```

   On Windows (PowerShell):

   ```powershell
   Copy-Item js\config.example.js js\config.js
   ```

2. Open `js/config.js` and replace the placeholders:

   ```js
   window.SUPABASE_CONFIG = {
     url: "https://YOUR_PROJECT_REF.supabase.co",
     anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
   };
   ```

3. Save the file. **`js/config.js` is gitignored** — do not commit it.

### Step 5: Test the waitlist form

1. Start the local server: `npx serve .`
2. Open `http://localhost:3000` and scroll to **Get notified when TrustCode launches**.
3. Submit a test email and tool selection.
4. In Supabase, go to **Table Editor** → `waitlist_signups` and confirm the row appears.

### Step 6: Deploy (optional)

Deploy the static site to Vercel, Netlify, GitHub Pages, etc.

- Upload `js/config.js` with your production credentials (via host env vars or build step), **or**
- Keep `config.js` on the server with your anon key (standard for Supabase + static sites).

Do **not** commit `js/config.js` to git.

---

## View waitlist signups

In Supabase Dashboard:

- **Table Editor** → `waitlist_signups` — browse all entries
- **SQL Editor** — run queries, e.g.:

  ```sql
  select email, tool, created_at
  from waitlist_signups
  order by created_at desc;
  ```

---

## Project structure

```
trustcode landing/
├── index.html              # Landing page
├── js/
│   ├── config.example.js   # Template for Supabase credentials
│   ├── config.js           # Your credentials (create locally, gitignored)
│   └── waitlist.js         # Form → Supabase insert logic
└── supabase/
    └── schema.sql          # Database table + RLS policies
```

## Tech stack

- HTML + [Tailwind CSS](https://tailwindcss.com/) (CDN)
- [Supabase](https://supabase.com/) — PostgreSQL + REST API for waitlist
- [Geist](https://vercel.com/font) and [JetBrains Mono](https://www.jetbrains.com/lp/mono/) fonts
- [Material Symbols](https://fonts.google.com/icons) icons
