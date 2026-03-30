import { execSync, spawn } from "child_process";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const CACHE_FILE = path.join(ROOT, "node_modules", ".cache", "ncu-last-check");
const CHECK_INTERVAL_MS = 1000 * 60 * 60 * 4; // 4 hours

// ── 1. Check for outdated packages (throttled) ─────────────────────────────
function shouldCheckUpdates() {
  try {
    if (!fs.existsSync(CACHE_FILE)) return true;
    const lastCheck = Number(fs.readFileSync(CACHE_FILE, "utf-8").trim());
    return Date.now() - lastCheck > CHECK_INTERVAL_MS;
  } catch {
    return true;
  }
}

if (shouldCheckUpdates()) {
  console.log("🔍 Checking for outdated packages...\n");
  try {
    execSync("npx npm-check-updates", { stdio: "inherit" });
  } catch {
    console.log("⚠ Could not check for updates.\n");
  }
  // Save timestamp
  try {
    const cacheDir = path.dirname(CACHE_FILE);
    if (!fs.existsSync(cacheDir)) fs.mkdirSync(cacheDir, { recursive: true });
    fs.writeFileSync(CACHE_FILE, String(Date.now()));
  } catch {
    // non-critical
  }
} else {
  console.log("✓ Package update check skipped (checked recently).\n");
}

// ── 2. Clean stale lock file ────────────────────────────────────────────────
const lockFile = path.join(ROOT, ".next", "dev", "lock");
try {
  if (fs.existsSync(lockFile)) {
    fs.unlinkSync(lockFile);
    console.log("🔓 Removed stale .next/dev/lock file.\n");
  }
} catch {
  // ignore
}

// ── 3. Start dev server (spawn, not execSync) ───────────────────────────────
console.log("🚀 Starting development server...\n");

const nextBin = path.join(ROOT, "node_modules", "next", "dist", "bin", "next");
const child = spawn(process.execPath, [nextBin, "dev", "--turbo"], {
  stdio: "inherit",
  cwd: ROOT,
});

child.on("close", (code) => {
  process.exit(code ?? 0);
});

// Forward Ctrl+C gracefully
process.on("SIGINT", () => {
  child.kill("SIGINT");
});
process.on("SIGTERM", () => {
  child.kill("SIGTERM");
});