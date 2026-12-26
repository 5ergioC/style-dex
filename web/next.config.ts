import path from "node:path";
import type { NextConfig } from "next";

const webRoot = process.cwd();
const repoRoot = path.join(webRoot, "..");
// The shared schema lives in ../schema and imports "zod". Point it at web's own copy
// so the build works even when only web/ has node_modules (e.g. Vercel root = web).
const zodDir = path.join(webRoot, "node_modules", "zod");

const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // globalNotFound: one 404 page for the whole site; the app has two root layouts ((root) and (site)),
  // so a plain not-found.tsx has no single layout to render in.
  experimental: { externalDir: true, globalNotFound: true },
  turbopack: {
    root: repoRoot,
    // Relative to web/ (the project), not to turbopack.root: a clean clone has no node_modules in the repo root.
    resolveAlias: { zod: "./node_modules/zod" },
  },
  webpack: (cfg) => {
    cfg.resolve.alias = { ...cfg.resolve.alias, zod: zodDir };
    return cfg;
  },
};

export default config;
