# Real Estate Sales CRM

This is a web-based real estate sales CRM built with Next.js, Prisma, PostgreSQL-ready models, role-based access, protected routes, seed users, deployment docs, and a self-audit report.

## Run Locally

1. Install dependencies:
   `npm install`
2. Copy `.env.example` to `.env`.
3. Add a real PostgreSQL `DATABASE_URL`.
4. Push the database schema:
   `npm run db:push`
5. Seed demo users:
   `npm run db:seed`
6. Start the app:
   `npm run dev`
7. Open `http://localhost:3000/login`.

## Publish As A Webpage

Use this simple production route:

1. Create a hosted PostgreSQL database on Neon, Supabase, or Railway.
2. Copy its PostgreSQL connection string.
3. Push this project to GitHub.
4. Import the GitHub repository into Vercel.
5. Add these Vercel environment variables:
   - `DATABASE_URL`
   - `AUTH_SECRET`
   - `NEXTAUTH_URL`
   - `APP_URL`
   - `NODE_ENV`
   - `ADMIN_EMAIL`
   - `ADMIN_DEFAULT_PASSWORD`
6. Set `NEXTAUTH_URL` and `APP_URL` to your final Vercel URL.
7. Deploy on Vercel.
8. Run the seed command once against the production database.
9. Open your Vercel URL and log in at `/login`.

More detailed deployment instructions are in `docs/DEPLOYMENT.md`.

## Publish Without GitHub Or Vercel

Use Railway:

1. Create a Railway account.
2. Create a new empty project.
3. Add a PostgreSQL database service.
4. Deploy this local project folder with Railway CLI.
5. Add the environment variables from `.env.example`.
6. Run the database schema and seed commands.
7. Open the Railway-generated public web link.

## Demo Login

After seeding, the demo password is:

`ChangeMe@123`

Seeded account emails are listed in `docs/SEED_CREDENTIALS.md`.

Change all demo passwords before real team usage.
