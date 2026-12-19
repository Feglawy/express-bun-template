import { config } from "@util/env";
import { RedisClient } from "bun";
import { AppError } from "./app.error";

let cache: InstanceType<typeof RedisClient> | null = null;

export const getCacheClient = () => {
  if (!config.cache.url) {
    throw new AppError("Cache is not configured", 500, false);
  }

  if (!cache) {
    cache = new RedisClient(config.cache.url);
  }

  return cache;
};

export const closeCacheClient = () => {
  if (!cache) return;

  cache.close();

  cache = null;
};
