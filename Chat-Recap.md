# DIRECT DRMS Chat Recap

## Project and stack

- DIRECT is a localized DILG Document and Records Management System.
- Frontend: React + Vite.
- Server: Next.js App Router.
- Database: Supabase-hosted PostgreSQL.
- ORM: Prisma 7.10.1 with the PostgreSQL driver adapter.
- Supabase Auth is intended for sign-in; the app login flow is not yet connected.

## Repository copies

There are two local copies:

- Active VS Code repository: `C:\Users\franz\OneDrive\Desktop\DIRECT-DILG`
- Earlier workspace copy: `C:\Users\franz\OneDrive\Documents\ChatGPT\DIRECT DRMS - DILG`

Changes made in one copy do not appear in the other automatically. The user asked that files not be changed directly unless explicitly requested. Changes have not been committed or pushed by the assistant.

## Homepage prototype

- A React homepage prototype with grid and list task views was created in the Documents copy under `direct-drms/client`.
- It uses local sample tasks and activity; grid/list toggle, search, status filter, and sort work locally.
- The Contributions panel is intentionally neutral while its empty state is undecided.
- This homepage prototype has not been copied into the Desktop repository; the dashboard page should not be implemented until requested.

## Server and admin data

- The Next.js/Prisma server setup from the Documents copy was copied into the Desktop repository at `direct-drms/server`.
- The Desktop server now includes Prisma models for `Role`, `Position`, and `UserProfile`; sample roles and positions; a migration with RLS enabled; and an idempotent seed script.
- `UserProfile.id` is intended to match the Supabase Auth user UUID. Passwords stay in Supabase Auth.
- Sample records cover roles and positions only. No profile was seeded for `sample.admin@example.com` because its Auth UUID was not supplied.
- The migration and seed have **not** been run against Supabase. The app still needs authenticated and authorized server routes before admin data can be managed through the UI.
- The Desktop server build passed after `npm ci`; Prisma validation, client generation, and seed syntax checks passed. Next.js emitted a non-blocking warning because the Desktop repo root and server folder both have lockfiles.

## Supabase environment

- The Desktop server `.env` was preserved. The successful Next.js build reported that it loaded `.env`, not `.env.example`.
- The connection string contents were not inspected. Confirm they point to the intended development Supabase project before applying migrations or seeds.
- Prisma CLI migration configuration uses `DIRECT_URL`; the seed script uses `DATABASE_URL`.
- `.env.example` is a template and may be deleted without affecting runtime, though keeping a placeholder template can help setup.

## Current next steps

1. In the Desktop copy, edit `direct-drms/server/prisma/schema.prisma` to change database structure.
2. Review the migration, then run `npm run db:migrate` against the intended development database.
3. Run `npm run db:generate` after schema changes and `npm run db:seed` when sample roles/positions are wanted.
4. Use `npm run db:studio` or Supabase Table Editor to view/edit rows. Prefer Prisma schema plus migrations for structure changes.
5. Later, connect Supabase Auth sign-in to the Next.js server and enforce admin authorization before adding admin APIs or dashboard UI.

## Learning resources shared

- Prisma 7 with Supabase: https://www.youtube.com/watch?v=cVB7Bv0T16M
- Prisma schema, migrations, and queries: https://www.youtube.com/watch?v=JRdzGD8ms98
- Supabase Auth with Next.js 16: https://www.youtube.com/watch?v=n_sNri8TGGo
- Supabase Next.js user-management tutorial: https://supabase.com/docs/guides/getting-started/tutorials/with-nextjs
