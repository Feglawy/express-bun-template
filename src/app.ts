import express, { type Express } from "express";
import { errorHandler } from "@middleware/error.middleware";
import morgan from "morgan";
import cors from "cors";
import helmet from "helmet";
import { config } from "@util/env";
import cookieParser from "cookie-parser";
import { get_health_router } from "@api/health/health.router";
import { not_found } from "@middleware/404-error.middleware";
import { getDatabase } from "@db/index";

export const app: Express = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({ origin: config.server.cors }));
app.use(helmet());

app.use(morgan("short"));

// routes
app.use("/health", get_health_router(config.db.url ? getDatabase() : undefined));

// error handler last
app.use(not_found);
app.use(errorHandler);
