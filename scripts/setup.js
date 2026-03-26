import prompts from "prompts";
(async () => {
  console.log("\n🚀 Starter Kit Setup\n");

  const response = await prompts([
    {
      type: "confirm",
      name: "useAuth",
      message: "Include Authentication (Clerk)?",
      initial: true,
    },
    {
      type: "confirm",
      name: "useBilling",
      message: "Include Billing (Lago)?",
      initial: false,
    },
    {
      type: "confirm",
      name: "useCMS",
      message: "Include CMS (Strapi)?",
      initial: false,
    },
  ]);

  console.log("\n📦 Selected Features:\n");

  console.log(`Auth (Clerk): ${response.useAuth ? "✅ Yes" : "❌ No"}`);
  console.log(`Billing (Lago): ${response.useBilling ? "✅ Yes" : "❌ No"}`);
  console.log(`CMS (Strapi): ${response.useCMS ? "✅ Yes" : "❌ No"}`);

  console.log("\n⚙️ Setup complete (manual integration can be added later).\n");
})();