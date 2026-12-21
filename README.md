# Express Bun starter

A small Express 5 API starter running on Bun. It includes JSON request handling, CORS, Helmet, structured logging, validated environment settings, a health endpoint, and optional PostgreSQL/Drizzle and Redis helpers.

## Requirements

- Bun
- Docker Compose (only if you want the local PostgreSQL and Redis services)

## Setup

```sh
cp .env.sample .env
bun install
bun run dev
```

The app listens on `http://localhost:3000`. `GET /health` checks that the HTTP service is running. `GET /health/db` checks PostgreSQL and returns `503` when `DB_URL` is not configured or the database is unavailable.

To start the local dependencies, run:

```sh
docker compose up -d
```

The sample database URL and Compose credentials use `app` for the username, password, and database name. Redis is available at `redis://localhost:6379`.

## Scripts

```sh
bun run dev             # run with watch mode
bun run build           # bundle the server into dist/
bun run start           # run the built server
bun test                # run tests
bun run test:watch      # run tests in watch mode
bun run test:coverage   # run tests with coverage
bun run db:generate     # generate Drizzle migrations
bun run db:migrate      # apply migrations
bun run db:studio       # open Drizzle Studio
```

`DB_URL` is required for database operations and migrations. Add application tables under `src/db/schema` and export them from `src/db/schema/index.ts`. The Redis client is created lazily when `getCacheClient()` is called.

## Environment

`ENV` accepts `development`, `testing`, or `production`; `HOST`, `PORT`, and `CORS_ORIGIN` configure the server. `CORS_ORIGIN` accepts a comma-separated list. `DB_URL` configures PostgreSQL, and `CACHE_URL` configures Redis. `.env.sample` also includes `DB_USER`, `DB_PASSWORD`, `DB_NAME`, and `DB_PORT` for Docker Compose.
