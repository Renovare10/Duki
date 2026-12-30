/// <reference types="vitest/config" />
import path from "node:path";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const root = path.dirname(fileURLToPath(import.meta.url));

/** App still imports ./data/catalog; serve the merged library (base + ladder) instead. */
function catalogToLibrary() {
  return {
    name: "duki-catalog-to-library",
    enforce: "pre" as const,
    resolveId(source: string, importer?: string) {
      if (source !== "./data/catalog" || !importer) return null;
      if (!importer.replace(/\\/g, "/").endsWith("/src/App.tsx")) return null;
      return path.resolve(root, "src/data/library.ts");
    },
  };
}

/**
 * Emits /sw.js from src/sw/sw-template.js with this build's app shell (index + hashed assets).
 * The version is a hash of that list, so every deploy that changes a file ships a new worker.
 */
function dukiServiceWorker() {
  return {
    name: "duki-service-worker",
    apply: "build" as const,
    generateBundle(this: { emitFile: (f: { type: "asset"; fileName: string; source: string }) => void }, _opts: unknown, bundle: Record<string, { fileName: string }>) {
      const assets = Object.values(bundle)
        .map((f) => f.fileName)
        .filter((f) => f.startsWith("assets/") && /\.(js|css|woff2?)$/.test(f))
        .sort();
      const urls = ["/", ...assets.map((f) => `/${f}`)];
      const version = createHash("sha256").update(urls.join("\n")).digest("hex").slice(0, 12);
      const source = readFileSync(path.resolve(root, "src/sw/sw-template.js"), "utf8")
        .replace("__DUKI_SW_VERSION__", version)
        .replace("__DUKI_PRECACHE__", JSON.stringify(urls));
      this.emitFile({ type: "asset", fileName: "sw.js", source });
    },
  };
}

export default defineConfig({
  plugins: [catalogToLibrary(), react(), dukiServiceWorker()],
  server: { port: 5173, strictPort: true },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
