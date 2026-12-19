import express, { type Express } from "express";
import { errorHandler } from "@middleware/error.middleware";
import morgan from "morgan";
import cors from "cors";
import helmet from "helmet";
import { config } from "@util/env";
import cookieParser from "cookie-parser";
import { health_router } from "@api/health/health.router";
import { not_found } from "@middleware/404-error.middleware";

export const app: Express = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({ origin: config.server.cors }));
app.use(helmet());

app.use(morgan("short"));

// routes
app.use("/health", health_router);

// error handler last
app.use(not_found);
app.use(errorHandler);
