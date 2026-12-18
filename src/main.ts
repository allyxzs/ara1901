import { readFileSync, writeFileSync } from "node:fs";
import { calendar, demoRequest, type CalendarRequest, type CalendarResult } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

function printCalendar(res: CalendarResult): void {
  console.log(MONTHS[res.month - 1] + " · " + res.region + " · " + res.in_season.length +
    " in season · " + res.peak_count + " at peak");
  for (const p of res.in_season) {
    console.log((p.peak ? "* " : "  ") + p.name.en.padEnd(16) + p.kind.padEnd(11) +
      "months " + p.months.map((m) => MONTHS[m - 1]).join(" "));
  }
  console.log("coming next month: " + (res.coming_next.join(", ") || "—"));
  console.log("ending this month: " + (res.ending.join(", ") || "—"));
  console.log("by month: " + res.by_month.map((m) => MONTHS[m.month - 1] + " " + m.count).join(" · "));
}

const cmd = process.argv[2] ?? "demo";
try {
  if (cmd === "--version" || cmd === "version") console.log("ara1901 1.0.0");
  else if (cmd === "demo") {
    console.log("ARA 1901 — Seasonal Produce Calendar (demo, 2026-12-18)");
    printCalendar(calendar(demoRequest()));
  } else if (cmd === "calendar") {
    const file = process.argv[3];
    if (!file) { console.error("usage: ara1901 calendar exemplo/estacao.json"); process.exit(2); }
    printCalendar(calendar(JSON.parse(readFileSync(file, "utf8")) as CalendarRequest));
  } else if (cmd === "grafico") {
    const svg = graficoSvg(calendar(demoRequest()));
    if (process.argv[3]) { writeFileSync(process.argv[3], svg); console.log("grafico written to " + process.argv[3]); }
    else process.stdout.write(svg);
  } else if (cmd === "serve") serve();
  else { console.error("usage: ara1901 [demo|calendar <file>|grafico [path]|serve|--version]"); process.exit(2); }
} catch (e) {
  console.error(e instanceof Error ? e.message : String(e));
  process.exit(1);
}
