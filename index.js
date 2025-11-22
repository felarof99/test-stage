import { Stagehand } from "@browserbasehq/stagehand";
import dotenv from "dotenv";

dotenv.config();

async function loginToWebsite() {
  const stagehand = new Stagehand({
    env: "LOCAL",
    verbose: 1,
    debugDom: true,
    headless: false,
    modelName: "anthropic/claude-sonnet-4-5-20250929",
    modelClientOptions: {
      apiKey: process.env.ANTHROPIC_API_KEY,
    },
  });

  try {
    console.log("🚀 Starting login automation...");
    await stagehand.init();

    const loginUrl = process.env.LOGIN_URL;
    const username = process.env.USERNAME;
    const password = process.env.PASSWORD;

    if (!loginUrl || !username || !password) {
      throw new Error("Missing LOGIN_URL, USERNAME, or PASSWORD in .env file");
    }

    await stagehand.page.goto(loginUrl, {
      waitUntil: "networkidle",
      timeout: 120000
    });

    await stagehand.page.act("click the member login button");
    await stagehand.page.waitForTimeout(2000);
    await stagehand.page.act({
      action: "enter %username% in the email or username field",
      variables: { username }
    });
    await stagehand.page.waitForTimeout(1000);

    await stagehand.page.act({
      action: "enter %password% in the password field",
      variables: { password }
    });
    await stagehand.page.waitForTimeout(1000);

    await stagehand.page.act("click the continue or login button");
    await stagehand.page.waitForTimeout(5000);

    console.log(`✅ Login successful! Current URL: ${stagehand.page.url()}`);
    await stagehand.page.waitForTimeout(5000);

  } catch (error) {
    console.error("❌ Error:", error.message);
    console.error("Stack:", error.stack);
    throw error;
  } finally {
    await stagehand.close();
  }
}

loginToWebsite()
  .then(() => {
    console.log("🎉 Automation completed successfully");
    process.exit(0);
  })
  .catch((error) => {
    console.error("💥 Automation failed:", error.message);
    process.exit(1);
  });

