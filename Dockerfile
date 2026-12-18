FROM oven/bun:alpine AS base
WORKDIR /app

#  deps: all dependencies, cached until the lockfile changes
FROM base AS deps
COPY package.json bun.lock ./
RUN --mount=type=cache,target=/root/.bun/install/cache \
  bun install --frozen-lockfile

# build: bundle src/ into a single dist/server.js
FROM deps AS build
COPY tsconfig.json ./
COPY src ./src
RUN bun build src/server.ts --outdir dist --target bun --minify

# migrate: one-off image for running drizzle migrations
# docker build --target migrate -t myapp-migrate .
FROM deps AS migrate
COPY . .
CMD ["bunx", "--bun", "drizzle-kit", "migrate"]

# runtime: just the bundle (it has no external dependencies) 
# Keep this as the LAST stage so a plain `docker build .` produces it.
FROM base AS runtime

# NODE_ENV -> Express/library optimizations
# ENV      -> this template's own switch (src/common/utils/env.ts + logger.ts).
#             If it is not "production", the logger loads pino-pretty,
#             which is not in the bundle, and the app crashes on start.
ENV NODE_ENV=production \
  ENV=production \
  PORT=3000

COPY --from=build --chown=bun:bun /app/dist ./dist

USER bun
EXPOSE 3000

CMD ["bun", "dist/server.js"]
