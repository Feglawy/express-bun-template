import { describe, expect, it, mock, beforeEach } from "bun:test";
import express from "express";
import request from "supertest";

import { get_health_router } from "@api/health/health.router";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { StatusCodes } from "http-status-codes";

// Mock database execute method
const mockExecute = mock(async () => []);

// Fake database instance
const mockDb = {
  execute: mockExecute,
} as unknown as NodePgDatabase;

// Create Express test application
const app = express();

app.use("/health", get_health_router(mockDb));

// Reset mocks before each test
beforeEach(() => {
  mockExecute.mockReset();
  mockExecute.mockResolvedValue([]);
});

// Health endpoint tests
describe("GET /health", () => {
  it("should return 200", async () => {
    const response = await request(app).get("/health");

    expect(response.status).toBe(StatusCodes.OK);
  });

  it("should return a valid health response", async () => {
    const response = await request(app).get("/health");

    expect(response.body.message).toBe("Service is healthy");
  });
});

// Database health endpoint tests
describe("GET /health/db", () => {
  it("should return 200 when database is healthy", async () => {
    const response = await request(app).get("/health/db");

    expect(response.status).toBe(StatusCodes.OK);
    expect(mockExecute).toHaveBeenCalled();
  });

  it("should return a valid health response", async () => {
    const response = await request(app).get("/health/db");

    expect(response.body.message).toBe("Service is healthy");
  });

  it("should handle database connection failure", async () => {
    mockExecute.mockRejectedValueOnce(new Error("Database connection failed"));

    const response = await request(app).get("/health/db");

    expect(response.status).toBe(StatusCodes.SERVICE_UNAVAILABLE);
  });
});
