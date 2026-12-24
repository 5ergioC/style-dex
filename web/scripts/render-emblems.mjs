// Renders each emblem page in emblems/src/<slug>.html to public/emblems/<slug>.webp with headless Chrome
// through the DevTools Protocol (Node 22+ built-in WebSocket). Run by hand after editing a page; the
// WebP files are committed, so the site build does not need Chrome.
//   node scripts/render-emblems.mjs [slug ...]
// Set CHROME_PATH if Chrome is not at the default Windows location.
import { spawn } from "node:child_process";
import { mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const WIDTH = 960;
const HEIGHT = 600;
const QUALITY = 82;
const webRoot = path.resolve(import.meta.dirname, "..");
const srcDir = path.join(webRoot, "emblems", "src");
const outDir = path.join(webRoot, "public", "emblems");
const chromePath = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";

const requested = process.argv.slice(2);
const slugs = requested.length ? requested : readdirSync(srcDir).filter((f) => f.endsWith(".html")).map((f) => f.slice(0, -5));
if (!slugs.length) throw new Error(`No emblem pages in ${srcDir}`);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const port = 9400 + Math.floor(Math.random() * 400);
const profile = mkdtempSync(path.join(tmpdir(), "emblem-chrome-"));
const chrome = spawn(chromePath, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, "--hide-scrollbars", "--force-color-profile=srgb", "--allow-file-access-from-files", "--enable-unsafe-swiftshader", "--use-angle=swiftshader", "about:blank"], { stdio: "ignore" });

async function pageSocketUrl() {
  for (let attempt = 0; attempt < 50; attempt++) {
    try {
      const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      const page = targets.find((t) => t.type === "page");
      if (page) return page.webSocketDebuggerUrl;
    } catch {
      // Chrome is still starting.
    }
    await sleep(200);
  }
  throw new Error(`Chrome did not expose a page on port ${port}`);
}

const socket = new WebSocket(await pageSocketUrl());
await new Promise((resolve, reject) => {
  socket.addEventListener("open", resolve, { once: true });
  socket.addEventListener("error", reject, { once: true });
});
let nextId = 0;
const pending = new Map();
socket.addEventListener("message", (event) => {
  const message = JSON.parse(event.data);
  const waiter = pending.get(message.id);
  if (!waiter) return;
  pending.delete(message.id);
  if (message.error) waiter.reject(new Error(`${waiter.method}: ${message.error.message}`));
  else waiter.resolve(message.result);
});
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const id = ++nextId;
    pending.set(id, { resolve, reject, method });
    socket.send(JSON.stringify({ id, method, params }));
  });

try {
  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: WIDTH, height: HEIGHT, deviceScaleFactor: 1, mobile: false });
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  for (const slug of slugs) {
    await send("Page.navigate", { url: pathToFileURL(path.join(srcDir, `${slug}.html`)).href });
    // Wait for load, decoded images, fonts and, when a page draws with WebGL, its window.emblemReady promise.
    const { exceptionDetails } = await send("Runtime.evaluate", {
      expression: "new Promise(r => (document.readyState === 'complete' ? r() : addEventListener('load', r))).then(() => Promise.all([...document.images].map(i => i.decode().catch(() => {})))).then(() => document.fonts.ready).then(() => window.emblemReady)",
      awaitPromise: true,
    });
    if (exceptionDetails) throw new Error(`${slug}: ${exceptionDetails.exception?.description ?? exceptionDetails.text}`);
    await sleep(300);
    const { data } = await send("Page.captureScreenshot", { format: "webp", quality: QUALITY, clip: { x: 0, y: 0, width: WIDTH, height: HEIGHT, scale: 1 } });
    writeFileSync(path.join(outDir, `${slug}.webp`), Buffer.from(data, "base64"));
    console.log(`emblems: ${slug}.webp`);
  }
} finally {
  socket.close();
  chrome.kill();
  await sleep(300);
  rmSync(profile, { recursive: true, force: true });
}
