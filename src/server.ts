import { app } from "./app";
import { config } from "@util/env";
import { logger } from "@util/logger";
import { closeDatabase } from "./db";
import { closeCacheClient } from "@lib/redis";

const onServerListen = () => {
  const NODE_ENV = config.server.env;
  const HOST = config.server.host;
  const PORT = config.server.port;

  logger.info(`Server (${NODE_ENV}) running on port http://${HOST}:${PORT}`);
};

const server = app.listen(
  config.server.port,
  config.server.host,
  onServerListen,
);

let isShuttingDown = false;

const cleanupResources = async () => {
  try {
    closeCacheClient();
    await closeDatabase();

    logger.info("Shutdown completed");
    process.exit(process.exitCode ?? 0);
  } catch (error) {
    logger.error(error, "Error during shutdown");
    process.exit(1);
  }
};

const shutdown = (signal: string) => {
  if (isShuttingDown) return;
  isShuttingDown = true;

  logger.info(`${signal} received. Shutting down...`);

  if (!server.listening) {
    void cleanupResources();
    return;
  }

  server.closeIdleConnections?.();

  server.close((error) => {
    if (
      error &&
      (error as NodeJS.ErrnoException).code !== "ERR_SERVER_NOT_RUNNING"
    ) {
      logger.error(error, "Error closing HTTP server");
      process.exitCode = 1;
    }

    void cleanupResources();
  });
};

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
