import { describe, expect, it } from "bun:test";
import request from "supertest";
import { app } from "@root/app";

describe("GET /health", () => {
  it("should return 200", async () => {
    const response = await request(app).get("/health");
    expect(response.status).toBe(200);
  });

  it("should return a valid health response", async () => {
    const response = await request(app).get("/health");
    expect(response.body.message).toBe("Service is healthy");
  });
});

describe("GET /health/db", () => {
  it("database should return 200", async () => {
    const resp = await request(app).get("/health/db");
    expect(resp.status).toBe(200);
  });

  it("database should return a valid health response", async () => {
    const resp = await request(app).get("/health/db");
    expect(resp.body.message).toBe("Service is healthy");
  });
});
