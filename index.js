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

        while (true) {
            await stagehand.page.waitForTimeout(2000);
            const result = await stagehand.page.act("check if the login is successful");
            if (result.success) {
                break;
            } else {
                await stagehand.page.act({
                    action: "enter username and password again %username% and %password%",
                    variables: { username, password }
                });
                await stagehand.page.waitForTimeout(2000);
            }
        }

        console.log(`✅ Login successful! Current URL: ${stagehand.page.url()}`);
        await stagehand.page.waitForTimeout(5000);

        await stagehand.page.act("click book space button, within that click book desk button");
        await stagehand.page.waitForTimeout(2000);

        // I want to select from dates nov 25, nov 26, nov 27, nov 28 in an array and do a for loop
        const dates = ["nov 25", "nov 26", "nov 27", "nov 28"];
        for (const date of dates) {
            await stagehand.page.act(`select ${date} from the date picker`);
            await stagehand.page.waitForTimeout(2000);

            const result = await stagehand.page.act("check if Salesforce Tower is available on that date");

            if (result.success) {
                // Salesforce Tower is available - book the desk
                console.log("✅ Salesforce Tower is available! Booking desk...");
                await stagehand.page.act("click the book desk button for Salesforce Tower and continue until you book the desk");
                console.log("🎉 Desk booked at Salesforce Tower!");
                break; // Exit the loop since we found and booked
            } else {
                // Not available - move to next date
                console.log("❌ Salesforce Tower not available, trying next date...");
                continue; // Move to next iteration
            }
        }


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

