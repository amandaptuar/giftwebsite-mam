import fs from "node:fs";
import path from "node:path";

function moveFolderContents(src, dest) {
  if (!fs.existsSync(src)) return;
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }

  const items = fs.readdirSync(src);
  for (const item of items) {
    const srcPath = path.join(src, item);
    const destPath = path.join(dest, item);

    if (fs.statSync(srcPath).isDirectory()) {
      moveFolderContents(srcPath, destPath);
    } else {
      // Copy then delete is safer than rename across partition bounds
      fs.copyFileSync(srcPath, destPath);
      fs.unlinkSync(srcPath);
    }
  }
}

function cleanUp() {
  const distDir = path.resolve("dist");
  const clientDir = path.join(distDir, "client");
  const serverDir = path.join(distDir, "server");

  console.log("[postbuild] Reorganizing dist directory...");

  // 1. Move all client files directly to dist/
  if (fs.existsSync(clientDir)) {
    moveFolderContents(clientDir, distDir);
    fs.rmSync(clientDir, { recursive: true, force: true });
    console.log("[postbuild] Moved client assets to dist/ root.");
  }

  // 2. Remove server directory completely
  if (fs.existsSync(serverDir)) {
    fs.rmSync(serverDir, { recursive: true, force: true });
    console.log("[postbuild] Removed server assets.");
  }

  console.log("[postbuild] Dist directory successfully restructured for static deployment!");
}

try {
  cleanUp();
} catch (error) {
  console.error("[postbuild] Error during restructuration:", error);
}
