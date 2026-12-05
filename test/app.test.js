const request = require("supertest");
const app = require("../app");

describe("App Hola Mundo", () => {
  test("GET / responde 200 y devuelve una página HTML", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.headers["content-type"]).toMatch(/html/);
    expect(res.text).toContain("<html");
  });

  test("GET /style.css responde 200", async () => {
    const res = await request(app).get("/style.css");
    expect(res.statusCode).toBe(200);
    expect(res.headers["content-type"]).toMatch(/css/);
  });

  test("GET /script.js responde 200", async () => {
    const res = await request(app).get("/script.js");
    expect(res.statusCode).toBe(200);
    expect(res.headers["content-type"]).toMatch(/javascript/);
  });

  test("GET /health responde { status: 'ok' }", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ status: "ok" });
  });

  test("una ruta que no existe responde 404", async () => {
    const res = await request(app).get("/no-existe");
    expect(res.statusCode).toBe(404);
  });
});