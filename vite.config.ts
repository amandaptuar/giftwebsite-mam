// Polyfill process.stdin.off for environments where it is undefined (such as some Windows/PowerShell runners)
// to prevent Vite 7 teardown from throwing TypeError: process.stdin.off is not a function.
if (typeof process !== "undefined" && process.stdin && typeof process.stdin.off !== "function") {
  process.stdin.off = process.stdin.removeListener;
}

import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import fs from "node:fs";
import path from "node:path";

// Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
// @cloudflare/vite-plugin builds from this — wrangler.jsonc main alone is insufficient.
export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
    prerender: {
      enabled: true,
    },
  },
  plugins: [
    {
      name: "copy-server-entry",
      writeBundle() {
        const distServerDir = path.resolve("dist/server");
        const indexJs = path.join(distServerDir, "index.js");
        const serverJs = path.join(distServerDir, "server.js");
        if (fs.existsSync(indexJs)) {
          fs.copyFileSync(indexJs, serverJs);
          console.log("[copy-server-entry] Successfully copied index.js to server.js");
        }
      },
    },
  ],
});
