# Supabase setup

This project uses Supabase as the backend (Auth + Database). The code includes a small helper at `lib/supabaseClient.ts` that dynamically imports the `@supabase/supabase-js` package and returns a client when the required environment variables are present.

Steps to enable Supabase locally:

1. Install the Supabase JS client:

```powershell
npm install @supabase/supabase-js
```

2. Create a `.env.local` file at the project root with these variables (replace with your values):

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-public-anon-key
```

3. Restart the dev server:

```powershell
npm run dev
```

Notes
- The helper `lib/supabaseClient.ts` returns `null` if the package isn't installed or the env vars are missing. In that case the app falls back to local API route stubs under `app/api/*`.
- After installing Supabase and setting env vars, the `app/transactions/hooks/useTransactions.ts` and `app/budgets/hooks/useBudgets.ts` hooks will use Supabase directly.

If you want, I can install the package for you now (I will run `npm install @supabase/supabase-js`) and then run the dev server to verify everything. Say 'Yes install and run' to proceed.
