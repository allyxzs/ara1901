import { createServer } from "node:http";
import { calendar, demoRequest, type CalendarRequest } from "./core.ts";
import { pageHTML } from "./pagina.ts";

export const PORT = 19010;

export function makeServer() {
  return createServer((req, res) => {
    const send = (code: number, type: string, body: string) => {
      res.writeHead(code, { "Content-Type": type });
      res.end(body);
    };
    if (req.url === "/" && req.method === "GET") return send(200, "text/html; charset=utf-8", pageHTML);
    if (req.url === "/api/health") return send(200, "application/json", JSON.stringify({ ok: true, agente: "ara1901", porta: PORT }));
    if (req.url === "/api/demo") return send(200, "application/json", JSON.stringify(calendar(demoRequest())));
    if (req.url === "/api/calendar") {
      if (req.method !== "POST") return send(405, "application/json", JSON.stringify({ error: "POST only" }));
      let body = "";
      req.on("data", (c) => { body += c; });
      req.on("end", () => {
        try {
          const parsed = JSON.parse(body) as CalendarRequest;
          send(200, "application/json", JSON.stringify(calendar(parsed)));
        } catch (e) {
          send(400, "application/json", JSON.stringify({ error: String(e instanceof Error ? e.message : e) }));
        }
      });
      return;
    }
    send(404, "application/json", JSON.stringify({ error: "not found" }));
  });
}

export function serve(): void {
  makeServer().listen(PORT, "127.0.0.1", () => {
    console.log("ARA 1901 Seasonal Produce Calendar at http://127.0.0.1:" + PORT);
  });
}
