import { Stagehand } from "@browserbasehq/stagehand";
import dotenv from "dotenv";
import { z } from "zod";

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
        const agent = stagehand.agent();

        const loginUrl = process.env.LOGIN_URL;
        const username = process.env.USERNAME;
        const password = process.env.PASSWORD;

        if (!loginUrl || !username || !password) {
            throw new Error("Missing LOGIN_URL, USERNAME, or PASSWORD in .env file");
        }

        await page.goto(loginUrl, { waitUntil: "networkidle", timeout: 120000 });

        await agent.execute({
            instruction: `Login to the website using username "${username}" and password "${password}". Keep retrying until you see Home button, Book Space button, and Your Bookings text on the page.`,
            maxSteps: 15
        });

        const LoginStateSchema = z.object({
            hasHome: z.boolean(),
            hasBookSpace: z.boolean(),
            hasYourBookings: z.boolean()
        });

        const loginState = await page.extract({
            instruction: "Check if 'Home' button, 'Book Space' button, and 'Your Bookings' text are all visible",
            schema: LoginStateSchema
        });

        if (!loginState.hasHome || !loginState.hasBookSpace || !loginState.hasYourBookings) {
            throw new Error("Login verification failed");
        }

        const MAX_BOOKING_PAGE_ATTEMPTS = 3;

        await agent.execute({
            instruction: "Navigate to the desk booking page by clicking Book Space button, then clicking Book Desk button",
            maxSteps: 8
        });

        const BookingPageSchema = z.object({
            hasBookADeskHeading: z.boolean(),
            hasDatePicker: z.boolean(),
            hasCitySelector: z.boolean()
        });

        for (let attempt = 1; attempt <= MAX_BOOKING_PAGE_ATTEMPTS; attempt++) {
            const bookingPage = await page.extract({
                instruction: "Check if page has 'Book a desk' heading, date picker, and city selector",
                schema: BookingPageSchema
            });

            if (bookingPage.hasBookADeskHeading && bookingPage.hasDatePicker && bookingPage.hasCitySelector) {
                break;
            }

            if (attempt < MAX_BOOKING_PAGE_ATTEMPTS) {
                await agent.execute({
                    instruction: "Navigate to the desk booking page. Check the current page state and click Book Space then Book Desk buttons to reach the page with 'Book a desk' heading, date picker, and city selector",
                    maxSteps: 8
                });
            } else {
                throw new Error(`Failed to reach desk booking page after ${MAX_BOOKING_PAGE_ATTEMPTS} attempts`);
            }
        }

        const dates = ["nov 25", "nov 26", "nov 27", "nov 28"];

        const AvailabilitySchema = z.object({
            isSalesforceTowerAvailable: z.boolean()
        });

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
