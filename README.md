# Buyer Leads App (skeleton)

This is a minimal Next.js + TypeScript + Prisma + SQLite skeleton implementing core features
for the Buyer Lead Intake assignment: CRUD, CSV import/export, Zod validation, simple demo auth,
and a CSV validator unit test.

## Quick start


1. Install dependencies:
   ```
   npm install
   ```
2. Generate Prisma client and run migrations (SQLite):
   ```
   npx prisma generate
   npx prisma migrate dev --name init
   node prisma/seed.js
   ```
3. Run the dev server:
   ```
   npm run dev
   ```
4. Open http://localhost:3000

## Notes
- DB is SQLite (`./dev.db`) — works out of the box after `migrate dev`.
- CSV import endpoint: `POST /api/buyers/import` (multipart/form-data with `file`).
- CSV export endpoint: `GET /api/buyers/export`
- This is a skeleton for quick review and extension. See code for more details.


## Finalized features added
- Ownership enforcement (owner only edit/delete unless admin)
- Concurrency check (updatedAt) on edit
- Simple in-memory rate limiting on APIs
- ErrorBoundary and basic accessibility improvements
- Status quick actions & tag suggestions in UI
- Additional unit test for CSV validator
