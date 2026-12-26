import request from "supertest";
import { describe, expect, it } from "vitest";
import createApi from "../src/createApi";

const app = createApi();
const github = { name: "GitHub", url: "https://github.com/features" };

describe("GET /api/monitors", () => {
  it("отдаёт пустой список, пока мониторов нет", async () => {
    const res = await request(app).get("/api/monitors");

    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it("отдаёт мониторы по порядку добавления", async () => {
    await request(app).post("/api/monitors").send(github);
    await request(app)
      .post("/api/monitors")
      .send({ name: "Example", url: "https://example.com/status" });

    const res = await request(app).get("/api/monitors");

    expect(res.body.map((monitor: { name: string }) => monitor.name)).toEqual([
      "GitHub",
      "Example",
    ]);
  });
});

describe("POST /api/monitors", () => {
  it("создаёт включённый монитор и отвечает 201", async () => {
    const res = await request(app).post("/api/monitors").send(github);

    expect(res.status).toBe(201);
    expect(res.body).toEqual({ id: 1, ...github, isActive: true });
  });

  it.each([
    ["пустое название", { name: "   ", url: github.url }],
    ["нет адреса", { name: "GitHub" }],
    ["адрес без протокола", { name: "GitHub", url: "github.com" }],
    ["протокол не http", { name: "GitHub", url: "ftp://github.com" }],
  ])("отвечает 400: %s", async (_case, body) => {
    const res = await request(app).post("/api/monitors").send(body);

    expect(res.status).toBe(400);
    expect(res.body.issues).toHaveLength(1);
  });

  it("отвечает 409 на повтор адреса", async () => {
    await request(app).post("/api/monitors").send(github);
    const res = await request(app).post("/api/monitors").send(github);

    expect(res.status).toBe(409);
  });

  // Шаг 2.3: исправил код — убери .skip, тест должен стать зелёным
  it.skip("отвечает 400 на битый JSON", async () => {
    const res = await request(app)
      .post("/api/monitors")
      .set("Content-Type", "application/json")
      .send('{"name": "GitHub"');

    expect(res.status).toBe(400);
  });

  it.skip("считает https://GitHub.com и https://github.com/ одним адресом", async () => {
    await request(app)
      .post("/api/monitors")
      .send({ name: "GitHub", url: "https://GitHub.com" });
    const res = await request(app)
      .post("/api/monitors")
      .send({ name: "GitHub", url: "https://github.com/" });

    expect(res.status).toBe(409);
  });
});
