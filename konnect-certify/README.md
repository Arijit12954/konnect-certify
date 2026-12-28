# Konnect Certify — Powered by Campus Konnect

A premium Next.js starter for an event certificate management platform. It includes:
- Editorial brown/ivory landing page with supplied Campus Konnect branding and visual reference.
- Interactive admin workspace prototype with event creation, filtering and claim-link preview.
- Participant claim page with browser-generated PNG certificate.
- Supabase client setup, environment template and SQL schema/RLS starter.

## Run locally
1. Install Node.js 20.9+.
2. Copy `.env.example` to `.env.local` and fill in your Supabase project URL and anon key.
3. Run `npm install`.
4. Run `npm run dev` and open http://localhost:3000.

The public landing page and demo flows work without Supabase credentials. The dashboard currently uses sample in-memory data and the claim page uses a demo certificate renderer. Do not use the demo as a production certificate issuance system until Supabase auth, database-backed event lookups, server-side rendering, storage upload, rate limiting and verification are completed.

## Supabase setup
1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL Editor.
3. Create a private `certificate-templates` storage bucket and a `issued-certificates` bucket.
4. Add the values from Project Settings → API to `.env.local`.
5. Keep `SUPABASE_SERVICE_ROLE_KEY` server-only. Never expose it in a `NEXT_PUBLIC_` variable.

## Production checklist
- Implement Supabase Auth and restrict dashboard routes to approved admin accounts.
- Replace sample dashboard state with database queries and mutations.
- Add a server-only claim endpoint that validates event status, claim token, expiry, per-event limits and participant data.
- Render certificates server-side from trusted templates and upload to private/public storage according to policy.
- Generate cryptographically random certificate IDs and add a public verification route.
- Add rate limits, audit logs, CAPTCHA/abuse controls, input sanitisation and backup policies.
- Configure custom domain, HTTPS, monitoring and privacy/retention policy.

## Deploy
Deploy the repository to Vercel. Add the same environment variables in Vercel Project Settings → Environment Variables, then redeploy.
