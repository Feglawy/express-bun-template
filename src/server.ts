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

const shutdown = async (signal: string) => {
  logger.info(`${signal} received. Shutting down...`);

  server.close(async (error) => {
    if (error) {
      logger.error(error, "Error closing HTTP server");
      process.exitCode = 1;
    }

    try {
      await closeDatabase();
      closeCacheClient();
      logger.info("Shutdown completed");
    } catch (error) {
      logger.error(error, "Error during shutdown");
      process.exitCode = 1;
    }
  });
};

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
