# BrainUp Labs store

An individual-customer storefront. Products and prices in the seed are examples. Ordering is unavailable in this phase.

## Local setup

Install Node.js, pnpm 12.6.0 and Docker with Docker Compose, and start Docker. In PowerShell, copy the local development configuration and start PostgreSQL:

```powershell
Copy-Item .env.example .env
docker compose up -d
```

Wait until `docker compose ps` shows PostgreSQL as healthy, then run:

```sh
pnpm install
pnpm db:migrate
pnpm db:seed
pnpm dev
```

Open http://localhost:3000. Checks: `pnpm lint`, `pnpm typecheck`, and `pnpm build`. For a production server, run `pnpm build` then `pnpm start`. The catalogue needs a running database and applied migration.

The Compose database credentials are for local development only. Its named volume keeps data across container restarts and `docker compose down`. Configure the production `DATABASE_URL` through deployment environment variables using the production database credentials; do not use the Compose credentials in production.

The repeatable seed upserts sample SKUs. Once real products are supplied, prepare an import script using Prisma's `product.upsert` as in `prisma/seed.ts`, mapping each record to a unique SKU and slug, name, description, image reference, integer paise price, stock quantity and active status. Run the reviewed script with `pnpm exec tsx path/to/import.ts` against the intended database. Deactivate or remove sample products explicitly before launch; do not run the sample seed against production. Validate the import and images before launch. Shipping coverage is intentionally empty until Jaipur and nearby PIN codes and rates are confirmed.

## Next phase

Guest checkout will support prepaid orders only, using Razorpay test mode during development. Validate the six-digit delivery PIN against approved coverage and calculate shipping before creating a payment. Re-read product prices, active status and stock on the server and calculate authoritative totals; cart values are only estimates.

Use a transactional, time-limited stock reservation with conditional stock updates or row locks to prevent concurrent overselling. Release reservations on failure or expiry, and reconcile payment status before releasing an uncertain payment. Verify payment signatures and capture status server-side; process duplicate notifications idempotently using unique event/payment identifiers. Send orders to fulfilment only after capture is confirmed.

Initially book couriers manually. A future authenticated, authorized staff interface should show paid orders, accept a tracking number or link, and mark an order shipped after handover. Courier provider selection remains open. Checkout and admin are not implemented in this phase.
