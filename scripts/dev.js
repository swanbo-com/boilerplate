// const { execSync } = require("child_process");
import { execSync } from "child_process";
console.log("🔍 Checking for outdated packages...\n");

try {
  execSync("npx npm-check-updates", { stdio: "inherit" });
} catch (err) {
  console.log("Could not check updates.");
}

console.log("\n🚀 Starting development server...\n");

execSync("npm run next-dev", { stdio: "inherit" });