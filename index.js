import { Stagehand } from "@browserbasehq/stagehand";
import dotenv from "dotenv";

dotenv.config();

async function bookDesk() {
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
        await stagehand.init();
        const page = stagehand.page;

        const loginUrl = process.env.LOGIN_URL;
        const username = process.env.USERNAME;
        const password = process.env.PASSWORD;

        if (!loginUrl || !username || !password) {
            throw new Error("Missing LOGIN_URL, USERNAME, or PASSWORD in .env file");
        }

        await page.goto(loginUrl, { waitUntil: "networkidle", timeout: 120000 });

        await page.act("click the member login button");
        await page.act({ action: "enter %username% in the email or username field", variables: { username } });
        await page.act({ action: "enter %password% in the password field", variables: { password } });
        await page.act("click the continue or login button");

        await page.act("click book space button, within that click book desk button");

        const dates = ["nov 25", "nov 26", "nov 27", "nov 28"];

        for (const date of dates) {
            await page.act(`select ${date} from the date picker`);

            const result = await page.act("check if Salesforce Tower is available on that date");

            if (result.success) {
                await page.act("click the book desk button for Salesforce Tower and continue until you book the desk");
                break;
            }
        }

    } catch (error) {
        console.error("Error:", error.message);
        throw error;
    } finally {
        await stagehand.close();
    }
}

bookDesk()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error("Failed:", error.message);
        process.exit(1);
    });
