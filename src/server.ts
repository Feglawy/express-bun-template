import { app } from "./app";
import { config } from "@util/env";
import { logger } from "@util/logger";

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

const onCloseSignal = () => {
  logger.info("sigint received, shutting down");
  server.close(() => {
    logger.info("server closed");
    process.exit();
  });
  setTimeout(() => process.exit(1), 10000).unref(); // Force shutdown after 10s
};

process.on("SIGINT", onCloseSignal);
process.on("SIGTERM", onCloseSignal);
