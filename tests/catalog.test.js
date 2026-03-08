const test = require("node:test");
const assert = require("node:assert/strict");
const { createApp } = require("../src/index");

let server;
let baseUrl;

async function request(path, options = {}) {
  const res = await fetch(`${baseUrl}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });
  const text = await res.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }
  return { status: res.status, data };
}

test.before(async () => {
  const app = createApp();
  server = app.listen(0);
  await new Promise((resolve) => server.on("listening", resolve));
  const { port } = server.address();
  baseUrl = `http://localhost:${port}`;
});

test.after(() => {
  server.close();
});

test("GET /health returns ok", async () => {
  const res = await request("/health");
  assert.equal(res.status, 200);
  assert.deepEqual(res.data, { status: "ok" });
});

test("GET /products returns a list", async () => {
  const res = await request("/products");
  assert.equal(res.status, 200);
  assert.ok(Array.isArray(res.data));
});

test("GET /categories returns a list", async () => {
  const res = await request("/categories");
  assert.equal(res.status, 200);
  assert.ok(Array.isArray(res.data));
});

test("POST /products creates a product", async () => {
  const res = await request("/products", {
    method: "POST",
    body: JSON.stringify({ name: "Pen", price: 1.5, categoryId: "c1" })
  });
  assert.equal(res.status, 201);
  assert.ok(res.data.id);
  assert.equal(res.data.name, "Pen");
});
