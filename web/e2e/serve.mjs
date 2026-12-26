// Minimal static server for the browser tests: serves web/out as a plain host would. Usage: node e2e/serve.mjs <port>
import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, sep } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = fileURLToPath(new URL("../out", import.meta.url));
// The headers Vercel adds to every response, so the tests see what they block.
const [{ headers }] = JSON.parse(readFileSync(new URL("../vercel.json", import.meta.url), "utf8")).headers;
const HEADERS = Object.fromEntries(headers.map(({ key, value }) => [key.toLowerCase(), value]));
const TYPES = {
  ".css": "text/css",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript",
  ".json": "application/json",
  ".md": "text/markdown; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".webp": "image/webp",
  ".xml": "application/xml",
};

if (!existsSync(join(OUT, "index.html"))) {
  console.error("web/out is missing. Run `npm run build` first.");
  process.exit(1);
}

createServer((request, response) => {
  let file = join(OUT, decodeURIComponent(new URL(request.url, "http://localhost").pathname));
  if (file !== OUT && !file.startsWith(OUT + sep)) return response.writeHead(403).end();
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  const found = existsSync(file);
  if (!found) file = join(OUT, "404.html");
  response.writeHead(found ? 200 : 404, { ...HEADERS, "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
  createReadStream(file).pipe(response);
}).listen(Number(process.argv[2]), "127.0.0.1");
