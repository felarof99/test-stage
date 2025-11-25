import { Stagehand } from "@browserbasehq/stagehand";
import dotenv from "dotenv";
import { z } from "zod";
import cron from "node-cron";

dotenv.config();

const LoginSchema = z.object({
    hasHome: z.boolean(),
    hasBookSpace: z.boolean(),
    hasYourBookings: z.boolean()
});

const BookingPageSchema = z.object({
    hasBookADeskHeading: z.boolean(),
    hasDatePicker: z.boolean(),
    hasCitySelector: z.boolean()
});

const AvailabilitySchema = z.object({
    isSalesforceTowerAvailable: z.boolean()
});

const DateVerificationSchema = z.object({
    selectedDate: z.string()
});

async function login(page, agent, credentials) {
    const MAX_ATTEMPTS = 3;

    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
        await page.act("click the member login button");
        await page.act({
            action: "enter %username% in the email or username field",
            variables: { username: credentials.username }
        });
        await page.act({
            action: "enter %password% in the password field",
            variables: { password: credentials.password }
        });
        await page.act("click the continue or login button");

        await agent.execute({
            instruction: `Check if you're logged in by looking for Home button, Book Space button, and Your Bookings text. If still on login page or login is incomplete, enter username "${credentials.username}" and password "${credentials.password}" and click the login/continue button. Keep trying until successfully logged in.`,
            maxSteps: 10
        });

        const loginState = await page.extract({
            instruction: "Check if 'Home' button, 'Book Space' button, and 'Your Bookings' text are all visible",
            schema: LoginSchema
        });

        if (loginState.hasHome && loginState.hasBookSpace && loginState.hasYourBookings) {
            return;
        }

        if (attempt === MAX_ATTEMPTS) {
            throw new Error("Login failed after maximum attempts");
        }
    }
}

async function navigateToBooking(page, agent) {
    const MAX_ATTEMPTS = 3;

    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
        await page.act("click the Book Space button");
        await page.act("click the Book Desk button");

        await agent.execute({
            instruction: "Check if you're on the desk booking page by looking for 'Book a desk' heading, date picker, and city selector. If not on the right page, navigate by clicking Book Space button then Book Desk button. Keep trying until you reach the booking page.",
            maxSteps: 10
        });

        const bookingPage = await page.extract({
            instruction: "Check if page has 'Book a desk' heading, date picker, and city selector",
            schema: BookingPageSchema
        });

        if (bookingPage.hasBookADeskHeading && bookingPage.hasDatePicker && bookingPage.hasCitySelector) {
            return;
        }

        if (attempt === MAX_ATTEMPTS) {
            throw new Error("Failed to navigate to booking page after maximum attempts");
        }
    }
}

async function selectAndVerifyDate(page, date, maxAttempts = 3) {
    const dayNumber = date.split(' ')[1];

    for (let attempt = 0; attempt < maxAttempts; attempt++) {
        await page.act(`select ${date} from the date picker`);
        await page.waitForTimeout(2000);

        const verification = await page.extract({
            instruction: "What date is currently selected in the date picker?",
            schema: DateVerificationSchema
        });

        if (verification.selectedDate.includes(dayNumber)) {
            return true;
        }
    }

    return false;
}

async function bookDesk(page, agent, dates) {
    for (const date of dates) {
        const dateSelected = await selectAndVerifyDate(page, date);

        if (!dateSelected) {
            continue;
        }

        const availability = await page.extract({
            instruction: "Check if Salesforce Tower is available for booking on the selected date",
            schema: AvailabilitySchema
        });

        if (availability.isSalesforceTowerAvailable) {
            await page.act("click the book desk button for Salesforce Tower");

            await agent.execute({
                instruction: "Complete the booking process for Salesforce Tower. Go through all steps, fill any required information, and continue until the desk is fully booked.",
                maxSteps: 15
            });
            return;
        }
    }

    throw new Error("Salesforce Tower not available on any of the specified dates");
}

async function main() {
    const stagehand = new Stagehand({
        env: "LOCAL",
        verbose: 1,
        debugDom: true,
        headless: false,
        // modelName: "anthropic/claude-sonnet-4-5-20250929",
        // modelClientOptions: {
        //     apiKey: process.env.ANTHROPIC_API_KEY,
        // },
        modelName: "openai/gpt-5-mini",
        modelClientOptions: {
        apiKey: process.env.OPENAI_API_KEY,
        },
        // modelName: "google/gemini-3-pro",
        // modelClientOptions: {
        //    apiKey: process.env.GEMINI_API_KEY,
        // },

    });

    try {
        await stagehand.init();
        const page = stagehand.page;
        const agent = stagehand.agent();

        const loginUrl = process.env.LOGIN_URL;
        const username = process.env.USERNAME;
        const password = process.env.PASSWORD;

        if (!loginUrl || !username || !password) {
            throw new Error("Missing LOGIN_URL, USERNAME, or PASSWORD in .env file");
        }

        await page.goto(loginUrl, { waitUntil: "networkidle", timeout: 120000 });

        const dates = ["nov 25", "nov 26", "nov 27", "nov 28"];

        await login(page, agent, { username, password });
        await navigateToBooking(page, agent);
        await bookDesk(page, agent, dates);

    } catch (error) {
        console.error("Error:", error.message);
        throw error;
    } finally {
        await stagehand.close();
    }
}

// Schedule to run every 30 minutes
console.log("🕐 Scheduling desk booking to run every 30 minutes");
console.log("⏰ Cron: */30 * * * * (every 30 mins, 24x7)");
console.log("🏠 Running: LOCAL\n");

// Run immediately on startup
main().catch(console.error);

// Schedule every 30 minutes
cron.schedule("*/30 * * * *", () => {
    console.log(`\n📅 [${new Date().toLocaleString()}] Running scheduled booking...`);
    main().catch(console.error);
});

console.log("\n✅ Scheduler is running. Press Ctrl+C to stop.\n");
