import { Stagehand } from "@browserbasehq/stagehand";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

/**
 * Main login automation function
 * This function navigates to a login page and performs authentication
 */
async function loginToWebsite() {
  // Initialize Stagehand with Anthropic
  const stagehand = new Stagehand({
    env: "LOCAL", // Use LOCAL for local browser, BROWSERBASE for cloud
    verbose: 1, // Set to 2 for more detailed logs
    debugDom: true, // Enable DOM debugging
    headless: false, // Set to true to run without UI
    modelName: "claude-sonnet-4-5-20250929", // Use Anthropic's Claude Sonnet 4.5 model
    modelClientOptions: {
      apiKey: process.env.ANTHROPIC_API_KEY,
    },
  });

  try {
    console.log("🚀 Starting login automation...");
    await stagehand.init();

    // Get login details from environment variables
    const loginUrl = process.env.LOGIN_URL;
    const username = process.env.USERNAME;
    const password = process.env.PASSWORD;

    if (!loginUrl || !username || !password) {
      throw new Error(
        "Please set USERNAME and PASSWORD in your .env file"
      );
    }

    console.log(`🌐 Navigating to: ${loginUrl}`);
    await stagehand.page.goto(loginUrl);
    await stagehand.page.waitForLoadState("networkidle");

    // Click the member login button
    await stagehand.page.act({
      action: "Click the member login button",
    });
    await stagehand.page.waitForTimeout(1500);

    // Enter username
    await stagehand.page.act({
      action: `Enter ${username} into the username field`,
    });
    await stagehand.page.waitForTimeout(1000);
    
    // Enter password
    await stagehand.page.act({
      action: `Enter ${password} into the password field`,
    });
    await stagehand.page.waitForTimeout(1000);
    
    // Submit the login
    await stagehand.page.act({
      action: "Click the continue button or submit the login form",
    });

    // Wait for navigation after login
    await stagehand.page.waitForLoadState("networkidle", { timeout: 10000 });

    console.log(`✅ Login successful! Current URL: ${stagehand.page.url()}`);

    // Keep browser open for 5 seconds to see the result
    await stagehand.page.waitForTimeout(5000);

  } catch (error) {
    console.error("❌ Error:", error.message);
    throw error;
  } finally {
    await stagehand.close();
  }
}

// Run the login automation
loginToWebsite()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Failed:", error);
    process.exit(1);
  });

