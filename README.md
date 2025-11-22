# Stagehand Login Automation

A simple but powerful website login automation tool built with [Stagehand](https://docs.stagehand.dev/) - an AI-powered browser automation framework.

## Features

- 🤖 **AI-Powered**: Uses natural language to identify and interact with login forms
- 🔐 **Secure**: Credentials stored in environment variables
- 📝 **Verbose Logging**: Clear console output for each step
- 🎯 **Reliable**: Combines AI flexibility with code precision
- 🌐 **Flexible**: Works with most login pages out of the box

## Prerequisites

- Node.js 18+ installed
- An OpenAI API key (or Anthropic API key)
- npm or pnpm package manager

## Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   ```bash
   cp .env.example .env
   ```

3. **Edit `.env` file** with your credentials:
   ```env
   # Required: Add your OpenAI API key
   OPENAI_API_KEY=sk-your-actual-openai-key-here
   
   # Configure your target website
   LOGIN_URL=https://your-target-site.com/login
   USERNAME=your_username
   PASSWORD=your_password
   ```

## Usage

Run the login automation:

```bash
npm start
```

For development with auto-reload:

```bash
npm run dev
```

## How It Works

1. **Initialize Stagehand**: Creates a controlled browser instance
2. **Navigate**: Opens the target login URL
3. **AI-Powered Login**: Uses natural language instructions to:
   - Find and fill the username field
   - Find and fill the password field
   - Locate and click the login button
4. **Verify**: Confirms successful login
5. **Extract Data**: Optionally extracts user information from the logged-in page

## Configuration Options

### Stagehand Initialization

You can customize the Stagehand instance in `index.js`:

```javascript
const stagehand = new Stagehand({
  env: "LOCAL",           // LOCAL or BROWSERBASE
  verbose: 1,             // 0, 1, or 2 for logging detail
  debugDom: true,         // Enable DOM debugging
  headless: false,        // true for headless mode
  modelName: "gpt-4o",    // AI model to use
});
```

### Using Browserbase (Cloud Browser)

To run in the cloud with [Browserbase](https://www.browserbase.com/):

1. Add to your `.env`:
   ```env
   BROWSERBASE_API_KEY=your_api_key
   BROWSERBASE_PROJECT_ID=your_project_id
   ```

2. Change the `env` setting:
   ```javascript
   const stagehand = new Stagehand({
     env: "BROWSERBASE",
     // ... other options
   });
   ```

## Customization

### Different Login Flows

The script uses natural language instructions, so it adapts to different login pages. You can modify the `act` instructions in `index.js`:

```javascript
// For email/password:
await stagehand.act({ action: `Enter "${username}" into the email field` });

// For username with specific labels:
await stagehand.act({ action: `Type "${username}" in the Username input` });

// For multi-step login:
await stagehand.act({ action: "Click the Continue button" });
```

### Adding Two-Factor Authentication

Add after the initial login:

```javascript
// Wait for 2FA prompt
await stagehand.page.waitForTimeout(2000);

// Enter 2FA code
const twoFactorCode = "123456"; // Get from your 2FA source
await stagehand.act({ 
  action: `Enter "${twoFactorCode}" into the authentication code field` 
});

await stagehand.act({ action: "Click the Verify button" });
```

### Extracting Data After Login

Use the `extract` method with custom schemas:

```javascript
const dashboardData = await stagehand.extract({
  instruction: "Extract the user's dashboard information",
  schema: {
    accountBalance: {
      type: "number",
      description: "The user's account balance",
    },
    notifications: {
      type: "number",
      description: "Number of unread notifications",
    },
  },
});

console.log("Dashboard data:", dashboardData);
```

## Troubleshooting

### "Cannot find module '@browserbasehq/stagehand'"

Run `npm install` to install dependencies.

### "Please set USERNAME and PASSWORD in your .env file"

Make sure you've created a `.env` file (copy from `.env.example`) and filled in your credentials.

### Login not working

1. Check that your `LOGIN_URL` is correct
2. Try increasing `verbose` to 2 for more detailed logs
3. Set `headless: false` to watch the browser in action
4. Some sites may have bot detection - consider using Browserbase cloud environment

### "Invalid API key"

Verify your OpenAI API key in the `.env` file. Get one from [OpenAI Platform](https://platform.openai.com/api-keys).

## Advanced Features

### Observing Elements

Use the `observe` method to analyze page elements:

```javascript
const elements = await stagehand.observe({
  instruction: "Find all buttons on the page",
});
console.log("Found elements:", elements);
```

### Custom Waiting

```javascript
// Wait for specific content
await stagehand.page.waitForSelector('text=Welcome');

// Wait for URL change
await stagehand.page.waitForURL('**/dashboard');
```

## Security Notes

- Never commit your `.env` file to version control
- Use environment variables for sensitive data
- Consider using a secrets manager for production
- The `.env` file is already in `.gitignore`

## Resources

- [Stagehand Documentation](https://docs.stagehand.dev/)
- [Stagehand GitHub](https://github.com/browserbase/stagehand)
- [Browserbase Documentation](https://docs.browserbase.com/)

## License

MIT

