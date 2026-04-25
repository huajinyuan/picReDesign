import { cpSync, existsSync, readFileSync, writeFileSync, mkdirSync, rmSync } from "fs";
import { join, resolve } from "path";

const ROOT = resolve(import.meta.dirname, "..");
const STANDALONE = join(ROOT, ".next", "standalone");
const ELECTRON_STANDALONE = join(ROOT, ".next", "electron-standalone");
const STATIC = join(ROOT, ".next", "static");
const PUBLIC = join(ROOT, "public");

if (!existsSync(STANDALONE)) {
  console.error("Standalone build not found. Run 'next build' first.");
  process.exit(1);
}

if (existsSync(ELECTRON_STANDALONE)) {
  rmSync(ELECTRON_STANDALONE, { recursive: true, force: true });
}

console.log("Copying standalone build...");
cpSync(STANDALONE, ELECTRON_STANDALONE, { recursive: true, dereference: true });

console.log("Copying static files...");
const targetStatic = join(ELECTRON_STANDALONE, ".next", "static");
if (!existsSync(targetStatic)) {
  mkdirSync(targetStatic, { recursive: true });
}
cpSync(STATIC, targetStatic, { recursive: true, dereference: true });

console.log("Copying public files...");
const targetPublic = join(ELECTRON_STANDALONE, "public");
if (!existsSync(targetPublic)) {
  mkdirSync(targetPublic, { recursive: true });
}
cpSync(PUBLIC, targetPublic, { recursive: true, dereference: true });

// Sanitize hardcoded absolute paths from the build machine
console.log("Sanitizing paths...");

const serverJsPath = join(ELECTRON_STANDALONE, "server.js");
if (existsSync(serverJsPath)) {
  let serverJs = readFileSync(serverJsPath, "utf-8");
  const buildPath = STANDALONE.replace(/\\/g, "/");
  const winBuildPath = STANDALONE.replace(/\//g, "\\\\");
  serverJs = serverJs.replaceAll(buildPath, ".");
  serverJs = serverJs.replaceAll(winBuildPath, ".");
  writeFileSync(serverJsPath, serverJs, "utf-8");
}

const rsfPath = join(ELECTRON_STANDALONE, ".next", "required-server-files.json");
if (existsSync(rsfPath)) {
  let rsf = readFileSync(rsfPath, "utf-8");
  const parsed = JSON.parse(rsf);
  if (parsed.config) {
    parsed.config.distDir = ".next";
  }
  writeFileSync(rsfPath, JSON.stringify(parsed, null, 2), "utf-8");
}

console.log("Electron standalone bundle ready at:", ELECTRON_STANDALONE);
