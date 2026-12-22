# Chiara Da Silva, Real Estate Agent

Real estate website for Chiara Da Silva (Woodbridge, Ontario).

## Run locally

    bun install
    bun run dev

## Settings

Copy `.env.example` to `.env.local`; add the same names on the host in production.

- `ADMIN_PASSWORD`: opens `/admin`, where enquiries are listed and exported
- `RESEND_API_KEY`, `LEAD_NOTIFY_TO`, `LEAD_NOTIFY_FROM`: email notice for new enquiries (optional)
- `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`: Chiara's own database. Without it, local development
  saves enquiries to `.data/leads.jsonl`, and a production build cannot save them.

The `leads` table is created by `drizzle/migrations/0000_create_leads.sql`.

## Launch checklist

- Fill the bracketed values in `src/lib/site.ts`
- Replace the sample data in `src/data/`, the draft bio and the review placeholders
- Connect the database and have the wording on `/privacy` and `/terms` approved
- Set `launched: true` in `src/lib/site.ts`
