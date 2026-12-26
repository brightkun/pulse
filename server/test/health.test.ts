import request from "supertest";
import { expect, it } from "vitest";
import createApi from "../src/createApi";

it("GET /api/health отвечает ok, когда база доступна", async () => {
  const res = await request(createApi()).get("/api/health");

  expect(res.status).toBe(200);
  expect(res.body).toEqual({ status: "ok" });
});
