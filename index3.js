import { Stagehand } from "@browserbasehq/stagehand";
import dotenv from "dotenv";
import { z } from "zod";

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

async function login(agent, page, credentials) {
    const MAX_ATTEMPTS = 3;

    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
        await agent.execute({
            instruction: `Login to the website using username "${credentials.username}" and password "${credentials.password}". Keep retrying until you see Home button, Book Space button, and Your Bookings text.`,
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

async function navigateToBooking(agent, page) {
    const MAX_ATTEMPTS = 3;

    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
        await agent.execute({
            instruction: "Navigate to the desk booking page by clicking Book Space button, then clicking Book Desk button",
            maxSteps: 8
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

async function bookDesk(agent, page, dates) {
    for (const date of dates) {
        await agent.execute({
            instruction: `Select ${date} from the date picker`,
            maxSteps: 5
        });

        const availability = await page.extract({
            instruction: "Check if Salesforce Tower is available for booking on the selected date",
            schema: AvailabilitySchema
        });

        if (availability.isSalesforceTowerAvailable) {
            await agent.execute({
                instruction: "Click the book desk button for Salesforce Tower and continue through all steps until the desk is fully booked",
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
        modelName: "anthropic/claude-sonnet-4-5-20250929",
        modelClientOptions: {
            apiKey: process.env.ANTHROPIC_API_KEY,
        },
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

        await login(agent, page, { username, password });
        await navigateToBooking(agent, page);
        await bookDesk(agent, page, dates);

    } catch (error) {
        console.error("Error:", error.message);
        throw error;
    } finally {
        await stagehand.close();
    }
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error("Failed:", error.message);
        process.exit(1);
    });
