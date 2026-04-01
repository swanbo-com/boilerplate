import prompts from "prompts";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const FEATURES_PATH = path.join(ROOT, "features.json");

(async () => {
  console.log("\n🚀 Starter Kit Setup\n");
  console.log(
    "Choose which optional features to enable for your project.\n"
  );
  console.log(
    "Disabled features will not be loaded, rendered, or accessible.\n"
  );

  const response = await prompts(
    [
      {
        type: "confirm",
        name: "auth",
        message: "Include Authentication (Clerk)?",
        initial: true,
      },
      {
        type: "confirm",
        name: "email",
        message: "Include Email (Resend)?",
        initial: true,
      },
      {
        type: "confirm",
        name: "billing",
        message: "Include Billing (Lago)?",
        initial: false,
      },
      {
        type: "confirm",
        name: "cms",
        message: "Include CMS (Strapi)?",
        initial: false,
      },
    ],
    {
      onCancel: () => {
        console.log("\n⚠️  Setup cancelled.\n");
        process.exit(0);
      },
    }
  );

  // Persist selections
  const features = {
    auth: response.auth ?? true,
    email: response.email ?? true,
    billing: response.billing ?? false,
    cms: response.cms ?? false,
  };

  fs.writeFileSync(FEATURES_PATH, JSON.stringify(features, null, 2) + "\n");

  // Summary
  console.log("\n📦 Selected Features:\n");
  console.log(`  Auth (Clerk):    ${features.auth ? "✅ Enabled" : "❌ Disabled"}`);
  console.log(`  Email (Resend):  ${features.email ? "✅ Enabled" : "❌ Disabled"}`);
  console.log(`  Billing (Lago):  ${features.billing ? "✅ Enabled" : "❌ Disabled"}`);
  console.log(`  CMS (Strapi):    ${features.cms ? "✅ Enabled" : "❌ Disabled"}`);

  console.log("\n📝 Next steps:\n");

  if (features.auth) {
    console.log(
      "  • Auth: Add NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY and CLERK_SECRET_KEY to .env"
    );
  }
  if (features.email) {
    console.log(
      "  • Email: Add RESEND_API_KEY to .env"
    );
  }
  if (features.billing) {
    console.log(
      "  • Billing: Add LAGO_API_KEY and LAGO_URL to .env, then run: docker compose up lago db redis"
    );
  }
  if (features.cms) {
    console.log(
      "  • CMS: Add NEXT_PUBLIC_STRAPI_URL to .env, then run: docker compose up strapi"
    );
  }

  console.log(
    `\n✅ Saved to features.json → run \`npm run dev\` to start.\n`
  );
  console.log(
    "💡 Disabled features are completely removed from the app at runtime.\n"
  );
})();