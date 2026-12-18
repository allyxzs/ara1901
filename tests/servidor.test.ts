import { test } from "node:test";
import assert from "node:assert/strict";
import { makeServer } from "../src/servidor.ts";

test("health, demo and calendar endpoints", async () => {
  const server = makeServer();
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  const port = (server.address() as { port: number }).port;
  try {
    const health = await (await fetch("http://127.0.0.1:" + port + "/api/health")).json();
    assert.equal(health.agente, "ara1901");
    assert.equal(health.porta, 19010);
    const demo = await (await fetch("http://127.0.0.1:" + port + "/api/demo")).json();
    assert.ok(demo.in_season.length > 0);
    const res = await fetch("http://127.0.0.1:" + port + "/api/calendar", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ month: 7, region: "south" }),
    });
    assert.equal(res.status, 200);
    const bad = await fetch("http://127.0.0.1:" + port + "/api/calendar", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ month: 99, region: "south" }),
    });
    assert.equal(bad.status, 400);
  } finally {
    server.close();
  }
});
