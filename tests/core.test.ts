import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { calendar, demoRequest } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";

test("december southeast: mango at peak, grape coming", () => {
  const res = calendar(demoRequest());
  const mango = res.in_season.find((p) => p.name.en === "mango");
  assert.ok(mango && mango.peak);
  assert.equal(mango.name.pt, "manga");
  assert.ok(res.peak_count >= 5);
  assert.equal(res.by_month.length, 12);
  assert.equal(res.by_month[11].count, res.in_season.length);
});

test("region offset shifts seasons", () => {
  const se = calendar({ month: 12, region: "southeast" });
  const south = calendar({ month: 12, region: "south" });
  // south shifts +1: mango peak moves Dec/Jan -> Jan/Feb
  const mangoSouth = south.in_season.find((p) => p.name.en === "mango");
  assert.ok(mangoSouth && !mangoSouth.peak);
  assert.notDeepEqual(se.in_season.map((p) => p.name.en), south.in_season.map((p) => p.name.en));
});

test("coming and ending are consistent", () => {
  const res = calendar({ month: 10, region: "southeast" });
  assert.ok(res.coming_next.includes("mango")); // mango starts in November
  for (const name of res.ending) {
    assert.ok(res.in_season.some((p) => p.name.en === name));
  }
});

test("invalid month and region throw", () => {
  assert.throws(() => calendar({ month: 13, region: "south" }));
  assert.throws(() => calendar({ month: 0, region: "south" }));
  assert.throws(() => calendar({ month: 6, region: "moon" }));
});

test("example file matches demo and grafico is deterministic", () => {
  const req = JSON.parse(readFileSync("exemplo/estacao.json", "utf8"));
  assert.deepEqual(calendar(req), calendar(demoRequest()));
  assert.equal(graficoSvg(calendar(demoRequest())), graficoSvg(calendar(demoRequest())));
});
