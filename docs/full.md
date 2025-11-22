### Run Next.js Development Server

Source: https://docs.stagehand.dev/integrations/vercel/configuration

Command to start the Next.js development server, enabling hot-reloading and other development features. This is a standard command for Next.js applications.

```bash
npm run dev
```

--------------------------------

### Project Setup and Execution Commands

Source: https://docs.stagehand.dev/first-steps/quickstart

Commands to navigate into the newly created project directory, copy the environment configuration file, and start the example script. Ensure your API keys are set in the .env file.

```bash
cd my-stagehand-app
cp .env.example .env
npm start

```

--------------------------------

### Create a Stagehand Project with CLI

Source: https://docs.stagehand.dev/v2/first-steps/quickstart

This command scaffolds a new Stagehand project with sensible defaults and an example script. It's the quickest way to start building web automations. No specific inputs are required, and it sets up a ready-to-run application.

```bash
npx create-browser-app
```

--------------------------------

### Create Stagehand Project with CLI

Source: https://docs.stagehand.dev/v3/first-steps/quickstart

Scaffolds a new Stagehand project using npx. This command initializes a ready-to-run application with default configurations and an example script. It's the quickest way to start building web automations with Stagehand.

```bash
npx create-browser-app
```

--------------------------------

### Run Stagehand Example Script with CLI

Source: https://docs.stagehand.dev/v3/first-steps/quickstart

Navigates into the created Stagehand project directory, copies environment variables, and starts the example script using npm. This involves setting up API keys in the .env file before execution.

```bash
cd my-stagehand-app
cp .env.example .env
npm start
```

--------------------------------

### Local SHTTP Server Start (Bash)

Source: https://docs.stagehand.dev/v3/integrations/mcp/configuration

Command to start the Browserbase MCP server locally using SHTTP transport on a specified port. This is a prerequisite for configuring a local SHTTP connection.

```bash
# Start server
node cli.js --port 8931
```

--------------------------------

### Run Local Browserbase MCP Server with SHTTP (Bash)

Source: https://docs.stagehand.dev/v2/integrations/mcp/setup

This bash command starts the locally built Browserbase MCP Server using the SHTTP (Streamable HTTP) transport method on a specified port. This is typically followed by a JSON configuration to connect to this running server.

```bash
node cli.js --port 8931
```

--------------------------------

### Stagehand Server Actions for Next.js

Source: https://docs.stagehand.dev/integrations/vercel/configuration

Defines server actions in TypeScript for a Next.js application. It includes functions to run the main Stagehand script, initialize and execute the main logic, and start a Browserbase session. Dependencies include Stagehand, SDK, and Zod for schema validation.

```typescript
// 🤘 Welcome to Stagehand!
// This file is from the [Stagehand docs](https://docs.stagehand.dev/sections/examples/nextjs).

"use server";

import { Stagehand } from "@browserbasehq/stagehand";
import { z } from "zod/v3";
import { Browserbase } from "@browserbasehq/sdk";

/**
 * Run the main Stagehand script
 */
async function main(stagehand: Stagehand) {
  // You can use the `page` instance to write any Playwright code
  // For more info: https://playwright.dev/docs/pom
  const page = stagehand.context.activePage();

  // In this example, we'll get the title of the Stagehand quickstart page
  await page?.goto("https://docs.stagehand.dev/");
  await stagehand.act("click the quickstart link");
  const { title } = await stagehand.extract(
    "extract the main heading of the page",
    z.object({
      title: z.string(),
    }),
  );

  return title;
}

/**
 * Initialize and run the main() function
 */
export async function runStagehand(sessionId?: string) {
  const stagehand = new Stagehand({
    env: "BROWSERBASE",
    apiKey: process.env.BROWSERBASE_API_KEY,
    projectId: process.env.BROWSERBASE_PROJECT_ID,
    verbose: 1,
    logger: console.log,
    browserbaseSessionID: sessionId,
    disablePino: true,
  });
  await stagehand.init();
  const result = await main(stagehand);
  console.log(result);
  await stagehand.close();
}

/**
 * Start a Browserbase session
 */
export async function startBBSSession() {
  const browserbase = new Browserbase();
  const session = await browserbase.sessions.create({
    projectId: process.env.BROWSERBASE_PROJECT_ID!,
  });
  const debugUrl = await browserbase.sessions.debug(session.id);
  return {
    sessionId: session.id,
    debugUrl: debugUrl.debuggerFullscreenUrl,
  };
}

```

--------------------------------

### Start Browserbase MCP Server Locally with SHTTP

Source: https://docs.stagehand.dev/v2/integrations/mcp/configuration

This bash command starts the Browserbase MCP server locally, listening on a specified port for SHTTP transport. It's typically used in conjunction with a JSON configuration file that points to this local server URL and includes necessary environment variables.

```bash
# Start server
node cli.js --port 8931
```

--------------------------------

### Start Agent on Target Page

Source: https://docs.stagehand.dev/v3/basics/agent

Improve agent success by navigating to the target page before executing tasks. This ensures the agent starts with the correct context, rather than having to find the page itself. The 'Do this' example shows the recommended approach.

```typescript
await page.goto('https://github.com/browserbase/stagehand');
await agent.execute('Get me the latest PR on the stagehand repo');
```

--------------------------------

### Intelligent Model Switching - TypeScript

Source: https://docs.stagehand.dev/v3/best-practices/cost-optimization

Implements a function `smartAct` that attempts to execute a prompt using a series of LLMs, starting with the least expensive. It falls back to more expensive models only if cheaper ones fail or are unsuitable for the task, aiming to reduce overall LLM costs. Requires Stagehand initialization for each model attempt.

```typescript
// Use models from least to most expensive based on task complexity
// See stagehand.dev/evals for performance comparisons
async function smartAct(prompt: string) {
  const models = ["google/gemini-2.5-flash", "openai/gpt-4o"];

  for (const model of models) {
    try {
      const stagehand = new Stagehand({
        env: "LOCAL",
        model: model
      });
      await stagehand.init();
      const [action] = await stagehand.observe(prompt);
      await stagehand.act(action);
      await stagehand.close();
      return;
    } catch (error) {
      console.log(`Falling back to ${model}...`);
      await stagehand.close();
    }
  }
}
```

--------------------------------

### Navigate and Execute Agent Task in Stagehand

Source: https://docs.stagehand.dev/basics/agent

Before executing a task, navigate the agent to the relevant web page using `page.goto()`. This ensures the agent starts in the correct context. The example demonstrates navigating to the Stagehand GitHub repository and then requesting the latest Pull Request.

```typescript
await page.goto('https://github.com/browserbase/stagehand');
await agent.execute('Get me the latest PR on the stagehand repo');

```

--------------------------------

### Run Development Server (Bash)

Source: https://docs.stagehand.dev/v3/integrations/vercel/configuration

These commands are used to start the development server for the Stagehand application using different package managers (npm, pnpm, yarn).

```bash
npm run dev

```

```bash
pnpm dev

```

```bash
yarn dev

```

--------------------------------

### Stagehand Client Component for Next.js

Source: https://docs.stagehand.dev/integrations/vercel/configuration

A React client component for Next.js that integrates with Stagehand. It allows users to start a Browserbase session, embed the debugging session in an iframe, and then execute the main Stagehand function using the defined server actions. It uses useState and useCallback hooks for state management and memoization.

```typescript
"use client";

import { useCallback, useState } from "react";
import { runStagehand, startBBSSession } from "@/app/stagehand/main";

export function StagehandEmbed() {
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [debugUrl, setDebugUrl] = useState<string | null>(null);

  const startSession = useCallback(async () => {
    const { sessionId, debugUrl } = await startBBSSession();
    setSessionId(sessionId);
    setDebugUrl(debugUrl);
    await runStagehand(sessionId);
  }, []);

  return (
    <div>
      {!sessionId && <button onClick={startSession}>Start Session</button>}
      {sessionId && debugUrl && (
        <iframe src={debugUrl} className="w-full h-full" />
      )}
    </div>
  );
}

```

--------------------------------

### Establish MCP Server Connections First in TypeScript

Source: https://docs.stagehand.dev/v3/best-practices/mcp-integrations

This example shows how to establish MCP connections before passing the client objects to the agent. It demonstrates connecting to both a remote server (Supabase) and starting a local MCP server (Notion) using `connectToMCPServer`. The agent is then configured to use these established clients for Supabase database and Notion interactions.

```typescript
import { connectToMCPServer } from "@browserbasehq/stagehand";

// Connect to MCP server
const supabaseClient = await connectToMCPServer(
  `https://server.smithery.ai/@supabase-community/supabase-mcp/mcp?api_key=${process.env.SMITHERY_API_KEY}`
);

// You can also pass the config to start a local MCP server
const notionClient = await connectToMCPServer({
  command: "npx",
  args: ["-y", "@notionhq/notion-mcp-server"],
  env: {
    NOTION_TOKEN: process.env.NOTION_TOKEN,
  },
});

// Use the connected client
const agent = stagehand.agent({
  provider: "openai", 
  model: "computer-use-preview",
  integrations: [supabaseClient, notionClient],
  systemPrompt: `You can interact with Supabase databases and Notion. Use these tools to store and retrieve data.`,
  options: {
    apiKey: process.env.OPENAI_API_KEY,
  },
});

await agent.execute("Search for restaurants in New Brunswick, NJ and save the first result to the database");
```

--------------------------------

### Test Stagehand deployment locally with Vercel dev server

Source: https://docs.stagehand.dev/v3/best-practices/deployments

Commands to install project dependencies and start the local Vercel development server. This allows testing the deployed function locally before a full deployment.

```bash
# ensure dependencies are installed
npm install

# start the local Vercel dev server
vercel dev --listen 5005
```

--------------------------------

### Establish MCP Connection First in TypeScript

Source: https://docs.stagehand.dev/best-practices/mcp-integrations

This example shows how to first establish MCP connections using `connectToMCPServer` and then pass these client objects to the Stagehand agent. It illustrates connecting to remote servers (like Supabase) and starting local MCP servers (like Notion). This method offers more control over the connection.

```typescript
import { connectToMCPServer } from "@browserbasehq/stagehand";

// Connect to MCP server
const supabaseClient = await connectToMCPServer(
  `https://server.smithery.ai/@supabase-community/supabase-mcp/mcp?api_key=${process.env.SMITHERY_API_KEY}`
);

// You can also pass the config to start a local MCP server
const notionClient = await connectToMCPServer({
  command: "npx",
  args: ["-y", "@notionhq/notion-mcp-server"],
  env: {
    NOTION_TOKEN: process.env.NOTION_TOKEN,
  },
});

// Use the connected client
const agent = stagehand.agent({
  provider: "openai", 
  model: "computer-use-preview",
  integrations: [supabaseClient, notionClient],
  systemPrompt: `You can interact with Supabase databases and Notion. Use these tools to store and retrieve data.`,
  options: {
    apiKey: process.env.OPENAI_API_KEY,
  },
});

await agent.execute("Search for restaurants in New Brunswick, NJ and save the first result to the database");

```

--------------------------------

### Initialize Stagehand and Access Context (TypeScript)

Source: https://docs.stagehand.dev/v3/references/context

Demonstrates how to initialize the Stagehand instance and retrieve the browser context object. This is the starting point for interacting with browser pages.

```typescript
const stagehand = new Stagehand({ env: "BROWSERBASE" });
await stagehand.init();
const context = stagehand.context;
```

--------------------------------

### CrewAI Task for Multi-step Navigation

Source: https://docs.stagehand.dev/v2/integrations/crew-ai/configuration

Defines a CrewAI task that involves a sequence of navigation and filtering steps: starting at the homepage, navigating to products, filtering by category, and extracting details of a top-rated product.

```python
navigation_task = Task(
    description="""
    Navigate and analyze:
    1. Start at homepage
    2. Navigate to products section  
    3. Filter by 'Electronics' category
    4. Find and extract details of highest-rated product
    """,
    agent=researcher,
)
```

--------------------------------

### Initialize Stagehand and Access Page Object

Source: https://docs.stagehand.dev/v3/references/page

Demonstrates how to initialize the Stagehand instance and access the first available page object. This is the starting point for interacting with browser pages.

```typescript
const stagehand = new Stagehand({ env: "LOCAL" });
await stagehand.init();
const page = stagehand.context.pages()[0];
```

--------------------------------

### Extract Data with String Instruction (TypeScript)

Source: https://docs.stagehand.dev/v2/references/extract

Extract data based on a natural language instruction without a predefined schema. The result is returned as a simple string. This is useful for quick extractions where complex typing is not required.

```typescript
await page.extract(instruction: string): Promise<{ extraction: string }>
```

--------------------------------

### Connect to MCP Server and Configure Agent (TypeScript)

Source: https://docs.stagehand.dev/v2/best-practices/mcp-integrations

This example shows how to establish an MCP server connection first using `connectToMCPServer` and then pass the resulting client objects to the Stagehand agent. This approach offers more control, allowing for custom connection configurations and local MCP server starts. It illustrates integrating with Supabase and Notion.

```typescript
import { connectToMCPServer } from "@browserbasehq/stagehand";

// Connect to MCP server
const supabaseClient = await connectToMCPServer(
  `https://server.smithery.ai/@supabase-community/supabase-mcp/mcp?api_key=${process.env.SMITHERY_API_KEY}`
);

// You can also pass the config to start a local MCP server
const notionClient = await connectToMCPServer({
  command: "npx",
  args: ["-y", "@notionhq/notion-mcp-server"],
  env: {
    NOTION_TOKEN: process.env.NOTION_TOKEN,
  },
});

// Use the connected client
const agent = stagehand.agent({
  provider: "openai", 
  model: "computer-use-preview",
  integrations: [supabaseClient, notionClient],
  instructions: `You can interact with Supabase databases and Notion. Use these tools to store and retrieve data.`,
  options: {
    apiKey: process.env.OPENAI_API_KEY,
  },
});

await agent.execute("Search for restaurants in New Brunswick, NJ and save the first result to the database");
```

--------------------------------

### Setup and Run Stagehand Example Script

Source: https://docs.stagehand.dev/v2/first-steps/quickstart

These commands navigate into the created project directory, copy the environment example file to set API keys, and then run the example script. Ensure your .env file contains necessary API keys before execution.

```bash
cd my-stagehand-app # Enter the project directory
cp .env.example .env  # Add your API keys
npm start # Run the example script
```

--------------------------------

### Create Browser App with npx

Source: https://docs.stagehand.dev/first-steps/quickstart

This command scaffolds a new browser application project. It sets up the necessary files and configurations for a ready-to-run application.

```bash
npx create-browser-app

```

--------------------------------

### Monitor Local System Resource Usage with Node.js

Source: https://docs.stagehand.dev/configuration/observability

This Node.js script monitors CPU load and memory usage using built-in modules. It starts a timer to periodically collect resource data and provides a summary of average and peak usage. Ensure Node.js is installed.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";
import * as os from 'os';
import { performance } from 'perf_hooks';

class LocalResourceMonitor {
  private cpuUsage: number[] = [];
  private memoryUsage: number[] = [];
  
  startMonitoring() {
    const interval = setInterval(() => {
      // Track system resources
      const memUsage = process.memoryUsage();
      this.memoryUsage.push(memUsage.heapUsed / 1024 / 1024); // MB
      
      // Track CPU (simplified)
      const loadAvg = os.loadavg()[0];
      this.cpuUsage.push(loadAvg);
    }, 1000);
    
    return interval;
  }
  
  getResourceSummary() {
    return {
      avgMemoryUsage: this.memoryUsage.reduce((a, b) => a + b, 0) / this.memoryUsage.length,
      peakMemoryUsage: Math.max(...this.memoryUsage),
      avgCpuLoad: this.cpuUsage.reduce((a, b) => a + b, 0) / this.cpuUsage.length,
      totalDataPoints: this.cpuUsage.length
    };
  }
}

const monitor = new LocalResourceMonitor();
const interval = monitor.startMonitoring();

const stagehand = new Stagehand({ env: "LOCAL" });

// ... run automation

clearInterval(interval);
console.log('Resource Usage:', monitor.getResourceSummary());

```

--------------------------------

### Deploy Next.js App with Vercel CLI

Source: https://docs.stagehand.dev/integrations/vercel/configuration

Initiates the deployment process for a Next.js application using the Vercel CLI. This command typically guides the user through the deployment configuration and execution.

```bash
vercel
```

--------------------------------

### Stagehand TypeScript Example Script

Source: https://docs.stagehand.dev/first-steps/quickstart

An example TypeScript script demonstrating Stagehand's core functionalities: initializing Stagehand, navigating pages, extracting data, performing actions, observing elements, and using an agent for complex tasks. Requires environment variables for API keys.

```typescript
import "dotenv/config";
import { Stagehand } from "@browserbasehq/stagehand";

async function main() {
  const stagehand = new Stagehand({
    env: "BROWSERBASE"
  });

  await stagehand.init();

  console.log(`Stagehand Session Started`);
  console.log(`Watch live: https://browserbase.com/sessions/${stagehand.browserbaseSessionID}`);

  const page = stagehand.context.pages()[0];

  await page.goto("https://stagehand.dev");

  const extractResult = await stagehand.extract("Extract the value proposition from the page.");
  console.log(`Extract result:\n`, extractResult);

  await stagehand.act("Click the 'Evals' button.");

  const observeResult = await stagehand.observe("What can I click on this page?");
  console.log(`Observe result:\n`, observeResult);

  const agent = stagehand.agent({
    cua: true,
    model: "google/gemini-2.5-computer-use-preview-10-2025",
    systemPrompt: "You're a helpful assistant that can control a web browser.",
  });

  const agentResult = await agent.execute("What is the most accurate model to use in Stagehand?");
  console.log(`Agent result:\n`, agentResult);

  await stagehand.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

```

--------------------------------

### Cache Agent Actions with Stagehand's agent() Function

Source: https://docs.stagehand.dev/best-practices/caching

This example shows how to cache actions performed by Stagehand's `agent()` function, including Computer Use Agent actions. Similar to `act()`, specifying a `cacheDir` enables caching. The cache key is automatically generated based on the instruction, start URL, and agent execution options. This ensures that subsequent runs with identical parameters reuse cached results, saving inference costs and time. The example includes setting up a Computer Use Agent and executing an instruction.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "BROWSERBASE",
  cacheDir: "agent-cache", // Specify a cache directory
});

await stagehand.init();
const page = stagehand.context.pages()[0];

await page.goto("https://browserbase.github.io/stagehand-eval-sites/sites/drag-drop/");

const agent = stagehand.agent({
  cua: true,
  model: {
    modelName: "google/gemini-2.5-computer-use-preview-10-2025",
    apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY
  },
  systemPrompt: "You are a helpful assistant that can use a web browser.",
});

await page.goto("https://play2048.co/");

// First run: uses LLM inference and caches
// Subsequent runs: reuses cached actions
const result = await agent.execute({
  instruction: "play a gane of 2048",
  maxSteps: 20,
});

console.log(JSON.stringify(result, null, 2));

```

--------------------------------

### Configure Agent with Direct MCP URL Integration (TypeScript)

Source: https://docs.stagehand.dev/v2/best-practices/mcp-integrations

This snippet demonstrates how to configure a Stagehand agent to use an MCP integration by providing a server URL directly in the agent's configuration. It's suitable for quick setups and standard API integrations. The agent can then use the specified tool, in this case, web search via Exa.

```typescript
const agent = stagehand.agent({
  provider: "openai",
  model: "computer-use-preview",
  integrations: [
    `https://mcp.exa.ai/mcp?exaApiKey=${process.env.EXA_API_KEY}`,
  ],
  instructions: `You have access to web search through Exa. Use it to find current information before browsing.`,
  options: {
    apiKey: process.env.OPENAI_API_KEY,
  },
});

await agent.execute("Search for the best headphones of 2025 and go through checkout for the top recommendation");
```

--------------------------------

### Stagehand TypeScript Example: Act, Extract, Observe, Agent

Source: https://docs.stagehand.dev/v2/first-steps/quickstart

This TypeScript script demonstrates core Stagehand functionalities: initializing Stagehand, navigating a page, extracting data, performing actions (clicking), observing elements, and using an agent for more complex tasks. It requires environment variables for API keys and relies on the '@browserbasehq/stagehand' library.

```typescript
import "dotenv/config";
import { Stagehand } from "@browserbasehq/stagehand";

async function main() {
  const stagehand = new Stagehand({
    env: "BROWSERBASE"
  });

  await stagehand.init();

  console.log(`Stagehand Session Started`);
  console.log(`Watch live: https://browserbase.com/sessions/${stagehand.browserbaseSessionID}`);

  const page = stagehand.page;

  await page.goto("https://stagehand.dev");

  const extractResult = await page.extract("Extract the value proposition from the page.");
  console.log(`Extract result:\n", extractResult);

  const actResult = await page.act("Click the 'Evals' button.");
  console.log(`Act result:\n`, actResult);

  const observeResult = await page.observe("What can I click on this page?");
  console.log(`Observe result:\n`, observeResult);

  const agent = await stagehand.agent({
    instructions: "You're a helpful assistant that can control a web browser.",
  });

  const agentResult = await agent.execute("What is the most accurate model to use in Stagehand?");
  console.log(`Agent result:\n`, agentResult);

  await stagehand.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

```

--------------------------------

### Install Vercel CLI

Source: https://docs.stagehand.dev/integrations/vercel/configuration

Installs the Vercel command-line interface globally using npm. The Vercel CLI is used for deploying Next.js applications to Vercel's platform.

```bash
npm add -g vercel
```

--------------------------------

### Configure Agent with MCP URL Integration in TypeScript

Source: https://docs.stagehand.dev/best-practices/mcp-integrations

This snippet demonstrates how to configure a Stagehand agent to use an MCP integration by directly providing the server URL in the agent's configuration. It's a simple approach for quick setup and assumes the necessary environment variable for the API key is set.

```typescript
const agent = stagehand.agent({
  provider: "openai",
  model: "computer-use-preview",
  integrations: [
    `https://mcp.exa.ai/mcp?exaApiKey=${process.env.EXA_API_KEY}`,
  ],
  systemPrompt: `You have access to web search through Exa. Use it to find current information before browsing.`,
  options: {
    apiKey: process.env.OPENAI_API_KEY,
  },
});

await agent.execute("Search for the best headphones of 2025 and go through checkout for the top recommendation");

```

--------------------------------

### Run Browserbase Server Locally (SHTTP)

Source: https://docs.stagehand.dev/v3/integrations/mcp/setup

This bash command initiates the locally built Browserbase MCP server, making it available via SHTTP on a specified port. This is typically used for local development and testing.

```bash
node cli.js --port 8931
```

--------------------------------

### Define and Run a CrewAI Task (Python)

Source: https://docs.stagehand.dev/integrations/crew-ai/configuration

Sets up a task for a CrewAI agent and executes the crew. The task specifies the action (e.g., visiting a URL and reporting content), and the `crew.kickoff()` method initiates the agent's process. Includes resource cleanup.

```python
# Create a task that uses the tool
research_task = Task(
    description="Go to https://www.example.com and tell me what you see on the homepage.",
    agent=researcher,
)

# Run the crew
crew = Crew(
    agents=[researcher],
    tasks=[research_task],
    verbose=True,
)

try:
    result = crew.kickoff()
    print(result)
finally:
    # Clean up resources
    stagehand_tool.close()
```

--------------------------------

### Monitor Local System Resources (TypeScript)

Source: https://docs.stagehand.dev/v3/configuration/observability

This snippet demonstrates how to monitor local system resource usage, including CPU load and memory consumption, using Node.js built-in modules like 'os' and 'perf_hooks'. It provides a class to start and stop monitoring, and to retrieve a summary of the collected resource data. This is useful for debugging performance issues in local development environments.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";
import * as os from 'os';
import { performance } from 'perf_hooks';

class LocalResourceMonitor {
  private cpuUsage: number[] = [];
  private memoryUsage: number[] = [];
  
  startMonitoring() {
    const interval = setInterval(() => {
      // Track system resources
      const memUsage = process.memoryUsage();
      this.memoryUsage.push(memUsage.heapUsed / 1024 / 1024); // MB
      
      // Track CPU (simplified)
      const loadAvg = os.loadavg()[0];
      this.cpuUsage.push(loadAvg);
    }, 1000);
    
    return interval;
  }
  
  getResourceSummary() {
    return {
      avgMemoryUsage: this.memoryUsage.reduce((a, b) => a + b, 0) / this.memoryUsage.length,
      peakMemoryUsage: Math.max(...this.memoryUsage),
      avgCpuLoad: this.cpuUsage.reduce((a, b) => a + b, 0) / this.cpuUsage.length,
      totalDataPoints: this.cpuUsage.length
    };
  }
}

const monitor = new LocalResourceMonitor();
const interval = monitor.startMonitoring();

const stagehand = new Stagehand({ env: "LOCAL" });

// ... run automation

clearInterval(interval);
console.log('Resource Usage:', monitor.getResourceSummary());
```

--------------------------------

### Page Load Optimization in TypeScript and Python

Source: https://docs.stagehand.dev/v2/best-practices/speed-optimization

Optimizes page load times by intercepting network requests and aborting resource types like images, fonts, and media. It then navigates to the specified URL, waiting only until the DOM is loaded ('domcontentloaded') to improve perceived performance. The context and page objects are required for routing and navigation.

```typescript
// Block heavy resources globally
await context.route('**/*', (route) => {
  const resourceType = route.request().resourceType();
  if (['image', 'font', 'media'].includes(resourceType)) {
    route.abort();
  } else {
    route.continue();
  }
});

// Use faster navigation
await page.goto(url, {
  waitUntil: 'domcontentloaded',  // Don't wait for images/fonts
  timeout: 10000
});
```

```python
# Block heavy resources globally
async def handle_route(route):
    resource_type = route.request.resource_type
    if resource_type in ['image', 'font', 'media']:
        await route.abort()
    else:
        await route.continue_()

await context.route('**/*', handle_route)

# Use faster navigation
await page.goto(url,
    wait_until='domcontentloaded',  # Don't wait for images/fonts
    timeout=10000
)
```

--------------------------------

### Cache Agent Actions with `agent()` in TypeScript

Source: https://docs.stagehand.dev/v3/best-practices/caching

Illustrates how to cache actions performed by an agent, including Computer Use Agent actions. Similar to `act()`, specifying a `cacheDir` in the Stagehand constructor enables caching. The cache key is automatically generated based on the instruction, start URL, execution options, and agent configuration, ensuring that identical agent executions are served from the cache.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "BROWSERBASE",
  cacheDir: "agent-cache", // Specify a cache directory
});

await stagehand.init();
const page = stagehand.context.pages()[0];

await page.goto("https://browserbase.github.io/stagehand-eval-sites/sites/drag-drop/");

const agent = stagehand.agent({
  cua: true,
  model: {
    modelName: "google/gemini-2.5-computer-use-preview-10-2025",
    apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY
  },
  systemPrompt: "You are a helpful assistant that can use a web browser.",
});

await page.goto("https://play2048.co/");

// First run: uses LLM inference and caches
// Subsequent runs: reuses cached actions
const result = await agent.execute({
  instruction: "play a gane of 2048",
  maxSteps: 20,
});

console.log(JSON.stringify(result, null, 2));
```

--------------------------------

### Initialize Stagehand with Groq Llama Model

Source: https://docs.stagehand.dev/v3/configuration/models

Initializes the Stagehand SDK with the Groq Llama-3.1-8b-instant model. It requires the `GROQ_API_KEY` to be set in the environment. The `Stagehand` class is imported from '@browserbasehq/stagehand'.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "BROWSERBASE",
  model: "groq/llama-3.1-8b-instant"
  // API key auto-loads from GROQ_API_KEY - set in your .env
});

await stagehand.init();
```

--------------------------------

### Navigate to Target Page Before Execution (TypeScript, Python)

Source: https://docs.stagehand.dev/v2/basics/agent

To improve agent accuracy and efficiency, navigate to the relevant web page using `page.goto()` before executing agent instructions. This ensures the agent operates within the correct context. The 'Do this' examples show pre-navigation, while 'Don't do this' examples rely on the agent to navigate.

```typescript
await page.goto('https://github.com/browserbase/stagehand');
await agent.execute('Get me the latest PR on the stagehand repo');
```

```python
await page.goto("https://github.com/browserbase/stagehand")
result = await agent.execute("Get me the latest PR on the stagehand repo")
```

--------------------------------

### Optimize Multi-Step Actions with Observe - TypeScript

Source: https://docs.stagehand.dev/v2/best-practices/speed-optimization

Reduces LLM calls by planning multiple actions with a single `observe()` call and executing them sequentially. This is significantly faster than individual `act()` calls, making it ideal for multi-step workflows.

```typescript
await page.act("Fill name field");        // LLM call #1
await page.act("Fill email field");       // LLM call #2
await page.act("Select country dropdown"); // LLM call #3

const formFields = await page.observe("Find all form fields to fill");

for (const field of formFields) {
  await page.act(field); // No LLM calls!
}
```

--------------------------------

### Smart Model Selection in TypeScript and Python

Source: https://docs.stagehand.dev/v2/best-practices/speed-optimization

Implements a strategy to use faster, less expensive models for simple tasks and premium models for complex ones. This class requires an instance of Stagehand for both fast and premium models. It accepts a 'simple' or 'complex' complexity parameter to determine which model to use, returning the result of the model's page.act function.

```typescript
class SpeedOptimizedStagehand {
  private fastModel: Stagehand;
  private premiumModel: Stagehand;

  async smartAct(page: Page, prompt: string, complexity: 'simple' | 'complex') {
    const model = complexity === 'simple' ? this.fastModel : this.premiumModel;
    return await model.page.act(prompt);
  }
}

// Use fast model for simple clicks/forms
await stagehand.smartAct(page, "Click submit", 'simple');

// Use premium model for complex reasoning
await stagehand.smartAct(page, "Find the cheapest flight option", 'complex');
```

```python
class SpeedOptimizedStagehand:
    def __init__(self):
        self.fast_model = Stagehand(model_name="fast-model")
        self.premium_model = Stagehand(model_name="premium-model")
    
    async def smart_act(self, page, prompt: str, complexity: str):
        model = self.fast_model if complexity == 'simple' else self.premium_model
        return await model.page.act(prompt)

# Use fast model for simple clicks/forms
await stagehand.smart_act(page, "Click submit", 'simple')

# Use premium model for complex reasoning  
await stagehand.smart_act(page, "Find the cheapest flight option", 'complex')
```

--------------------------------

### Agent Navigation - Separate Steps (Python)

Source: https://docs.stagehand.dev/v2/best-practices/prompting-best-practices

Demonstrates in Python the best practice of performing navigation actions before calling the `agent.execute` method. This ensures the agent focuses on the core task without navigational overhead.

```python
# Good - Navigate first
await page.goto('https://amazon.com')
await agent.execute('Search for wireless headphones under $100 and add the best rated one to cart')

# Bad - Navigation in task
await agent.execute('Go to Amazon, search for headphones, and add one to cart')
```

--------------------------------

### Optimize Multi-Step Actions with Observe - Python

Source: https://docs.stagehand.dev/v2/best-practices/speed-optimization

Reduces LLM calls by planning multiple actions with a single `observe()` call and executing them sequentially. This is significantly faster than individual `act()` calls, making it ideal for multi-step workflows.

```python
await page.act("Fill name field")        # LLM call #1
await page.act("Fill email field")       # LLM call #2  
await page.act("Select country dropdown") # LLM call #3

form_fields = await page.observe("Find all form fields to fill")

for field in form_fields:
    await page.act(field) # No LLM calls!
```

--------------------------------

### Install Stagehand and Dependencies for Next.js

Source: https://docs.stagehand.dev/integrations/vercel/configuration

Installs the necessary Stagehand and Playwright dependencies into an existing Next.js project. This command is for npm package manager.

```bash
npm install @browserbasehq/stagehand @browserbasehq/sdk playwright zod
```

--------------------------------

### Efficient Multi-Action Planning with Observe - TypeScript

Source: https://docs.stagehand.dev/v3/best-practices/speed-optimization

Replaces sequential act() calls with a single observe() to plan multiple actions, reducing LLM calls and improving execution speed by 2-3x. This is ideal for multi-step workflows.

```typescript
await stagehand.act("Fill name field");        // LLM call #1
await stagehand.act("Fill email field");       // LLM call #2
await stagehand.act("Select country dropdown"); // LLM call #3

// Use single observe to plan all form fields - one LLM call
const formFields = await stagehand.observe("Find all form fields to fill");

// Execute all actions without LLM inference
for (const field of formFields) {
  await stagehand.act(field); // No LLM calls!
}
```

--------------------------------

### Bulk Data Collection Across Multiple Pages

Source: https://docs.stagehand.dev/v3/references/context

This pattern illustrates how to open multiple pages concurrently using `Promise.all` and then extract data from each page using `stagehand.extract`. It's efficient for collecting data from a list of URLs.

```typescript
const urls = [
  "https://site1.com",
  "https://site2.com",
  "https://site3.com"
];

// Open all pages
const pages = await Promise.all(
  urls.map(url => context.newPage(url))
);

// Extract data from each
const data = await Promise.all(
  pages.map(page => stagehand.extract("get data", schema, { page }))
);
```

--------------------------------

### Wait for Content Before Extracting (Python)

Source: https://docs.stagehand.dev/v2/basics/extract

Ensures that dynamic content is loaded before attempting to extract data. This prevents issues with empty or partial results by using `page.act()` to wait for specific elements to appear.

```python
# Wait for content before extracting
await page.act("wait for the product listings to load")
products = await page.extract(
    "extract all product names and prices",
    schema=ProductList
)
```

--------------------------------

### Define and Run CrewAI Task in Python

Source: https://docs.stagehand.dev/v3/integrations/crew-ai/configuration

Defines a task for the agent and executes it using CrewAI's `kickoff` method. The task instructs the agent to visit a URL and report its findings. Includes cleanup for the StagehandTool.

```python
# Create a task that uses the tool
research_task = Task(
    description="Go to https://www.example.com and tell me what you see on the homepage.",
    agent=researcher,
)

# Run the crew
crew = Crew(
    agents=[researcher],
    tasks=[research_task],
    verbose=True,
)

try:
    result = crew.kickoff()
    print(result)
finally:
    # Clean up resources
    stagehand_tool.close()
```

--------------------------------

### Clone and Build Browserbase Server Locally

Source: https://docs.stagehand.dev/v3/integrations/mcp/setup

This bash script demonstrates the initial steps for local development of the Browserbase MCP server. It involves cloning the repository, navigating into the directory, and installing dependencies followed by building the project.

```bash
# Clone the Repo
git clone https://github.com/browserbase/mcp-server-browserbase.git
cd mcp-server-browserbase

# Install the dependencies and build the project
npm install && npm run build
```

--------------------------------

### Create Next.js App with Stagehand

Source: https://docs.stagehand.dev/integrations/vercel/configuration

This snippet shows how to create a new Next.js project using npm. It assumes Stagehand will be added subsequently. No specific Stagehand dependencies are installed in this step.

```bash
npm create next-app@latest stagehand-nextjs --yes
cd stagehand-nextjs
```

--------------------------------

### Wait for Content Before Extracting (TypeScript)

Source: https://docs.stagehand.dev/v2/basics/extract

Ensures that dynamic content is loaded before attempting to extract data. This prevents issues with empty or partial results by using `page.act()` to wait for specific elements to appear.

```typescript
// Wait for content before extracting
await page.act("wait for the product listings to load");
const products = await page.extract({
  instruction: "extract all product names and prices",
  schema: z.object({
    products: z.array(z.object({
      name: z.string(),
      price: z.string()
    }))
  })
});
```

--------------------------------

### Benchmark Workflow Actions (TypeScript)

Source: https://docs.stagehand.dev/v2/best-practices/speed-optimization

Compares the execution time of a series of direct page actions with an optimized approach using `page.observe` to find and execute actions. This helps in identifying performance bottlenecks and the effectiveness of optimization strategies.

```typescript
// Before optimization
console.time("workflow");
await page.act("Fill form");
await page.act("Click submit");
await page.act("Confirm submission");
console.timeEnd("workflow"); // 8000ms

// After optimization with observe planning
console.time("workflow-optimized");
const workflowActions = await page.observe("Find form, submit, and confirm elements");

// Execute actions sequentially to avoid conflicts
for (const action of workflowActions) {
  await page.act(action);
}
console.timeEnd("workflow-optimized"); // 500ms
```

--------------------------------

### Benchmark Workflow Actions (Python)

Source: https://docs.stagehand.dev/v2/best-practices/speed-optimization

Compares the execution time of a series of direct page actions with an optimized approach using `page.observe` to find and execute actions. This helps in identifying performance bottlenecks and the effectiveness of optimization strategies.

```python
import time

# Before optimization  
start = time.time()
await page.act("Fill form")
await page.act("Click submit") 
await page.act("Confirm submission")
print(f"Workflow took {(time.time() - start) * 1000:.0f}ms")  # 8000ms

# After optimization with observe planning
start = time.time()
workflow_actions = await page.observe("Find form, submit, and confirm elements")

# Execute actions sequentially to avoid conflicts
for action in workflow_actions:
    await page.act(action)
print(f"Optimized workflow took {(time.time() - start) * 1000:.0f}ms")  # 500ms
```

--------------------------------

### Configure Stagehand Environment Variables

Source: https://docs.stagehand.dev/integrations/vercel/configuration

Sets up essential environment variables required for Stagehand and Browserbase to function. These variables include API keys and project IDs, typically stored in a .env file. This is a configuration snippet, not executable code.

```env
BROWSERBASE_API_KEY=your-browserbase-api-key
BROWSERBASE_PROJECT_ID=your-browserbase-project-id
OPENAI_API_KEY=your-openai-api-key
```

--------------------------------

### Navigate Page with goto()

Source: https://docs.stagehand.dev/v3/references/page

Navigates the browser page to a specified URL. It allows configuring when navigation is considered complete and setting a timeout. Returns a Response object or null.

```typescript
await page.goto(url: string, options?: GotoOptions): Promise<Response | null>
```

--------------------------------

### Benchmarking Workflow Performance - TypeScript

Source: https://docs.stagehand.dev/v3/best-practices/speed-optimization

Compares the performance of a traditional sequential workflow with an optimized workflow using `observe` for planning actions. Demonstrates significant speed improvements with the optimized approach.

```typescript
// Before optimization
console.time("workflow");
await stagehand.act("Fill form");
await stagehand.act("Click submit");
await stagehand.act("Confirm submission");
console.timeEnd("workflow"); // 8000ms

// After optimization with observe planning
console.time("workflow-optimized");
const workflowActions = await stagehand.observe("Find form, submit, and confirm elements");

// Execute actions sequentially to avoid conflicts
for (const action of workflowActions) {
  await stagehand.act(action);
}
console.timeEnd("workflow-optimized"); // 500ms
```

--------------------------------

### Configure DOM Settle Timeout (Short)

Source: https://docs.stagehand.dev/v3/configuration/browser

Sets a short DOM settle timeout (500ms) for Stagehand, suitable for fast, static pages. This minimizes the wait time for the DOM to stabilize before Stagehand takes actions. It requires the Stagehand library.

```typescript
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  domSettleTimeout: 500 // Minimal wait
});
```

--------------------------------

### Agent Navigation - Separate Steps (TypeScript)

Source: https://docs.stagehand.dev/v2/best-practices/prompting-best-practices

Shows the correct way to use the `agent.execute` method by handling navigation separately before invoking the agent. This prevents the agent from needing to manage navigation tasks, leading to more focused execution.

```typescript
// Good - Navigate first
await page.goto('https://amazon.com');
await agent.execute('Search for wireless headphones under $100 and add the best rated one to cart');

// Bad - Navigation in task
await agent.execute('Go to Amazon, search for headphones, and add one to cart');
```

--------------------------------

### Initialize Stagehand and Browser Context (TypeScript)

Source: https://docs.stagehand.dev/v3/first-steps/ai-rules

Initializes the Stagehand framework, sets up environment and verbosity, and accesses browser context and pages. Dependencies include the Stagehand library.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "LOCAL", // or "BROWSERBASE"
  verbose: 2, // 0, 1, or 2
  model: "openai/gpt-4.1-mini", // or any supported model
});

await stagehand.init();

// Access the browser context and pages
const page = stagehand.context.pages()[0];
const context = stagehand.context;

// Create new pages if needed
const page2 = await stagehand.context.newPage();
```

--------------------------------

### Deploy App with Vercel (Bash)

Source: https://docs.stagehand.dev/v3/integrations/vercel/configuration

This command initiates the deployment of the application using the Vercel CLI after it has been installed. Ensure Vercel CLI is installed before running this command.

```bash
vercel

```

--------------------------------

### Initialize StagehandTool and Create Agent (Python)

Source: https://docs.stagehand.dev/integrations/crew-ai/configuration

Demonstrates initializing the StagehandTool with API keys and configuring a CrewAI agent. The StagehandTool enables agents to interact with websites, and the agent is defined with its role, goal, and available tools.

```python
import os
from crewai import Agent, Task, Crew
from crewai_tools import StagehandTool
from stagehand.schemas import AvailableModel

# Get API keys from environment
browserbase_api_key = os.environ.get("BROWSERBASE_API_KEY")
browserbase_project_id = os.environ.get("BROWSERBASE_PROJECT_ID")
model_api_key = os.environ.get("OPENAI_API_KEY")  # or ANTHROPIC_API_KEY

# Initialize the StagehandTool
stagehand_tool = StagehandTool(
    api_key=browserbase_api_key,
    project_id=browserbase_project_id,
    model_api_key=model_api_key,
    model_name=AvailableModel.GPT_4O,  # or AvailableModel.CLAUDE_3_7_SONNET_LATEST
)

# Create an agent with the tool
researcher = Agent(
    role="Web Researcher",
    goal="Find and summarize information from websites",
    backstory="I'm an expert at finding information online.",
    verbose=True,
    tools=[stagehand_tool],
)
```

--------------------------------

### Wait for Content Before Extracting with Stagehand

Source: https://docs.stagehand.dev/v3/basics/extract

Ensures that dynamic content is loaded before attempting to extract data. This prevents empty or incomplete results by using `stagehand.act()` to wait for specific elements to appear, followed by `stagehand.extract()` to retrieve the desired information. Assumes Zod schemas are used for data validation.

```typescript
await stagehand.act("wait for the product listings to load");
const products = await stagehand.extract(
  "extract all product names and prices",
  z.array(z.object({
    name: z.string(),
    price: z.string()
  }))
);
```

--------------------------------

### Implement Daily Budget Control - TypeScript

Source: https://docs.stagehand.dev/v3/best-practices/cost-optimization

Provides a `BudgetGuard` class to enforce daily spending limits for automation tasks. The `checkBudget` method throws an error if adding an `estimatedCost` would exceed the `maxDailyBudget`, helping to prevent unexpected expenses. The `dailySpend` is tracked internally.

```typescript
class BudgetGuard {
  private dailySpend = 0;
  private maxDailyBudget: number;
  
  constructor(maxDailyBudget: number = 25) {
    this.maxDailyBudget = maxDailyBudget;
  }
  
  checkBudget(estimatedCost: number): void {
    if (this.dailySpend + estimatedCost > this.maxDailyBudget) {
      throw new Error(`Daily budget exceeded: $${this.maxDailyBudget}`);
    }
    this.dailySpend += estimatedCost;
  }
}
```

--------------------------------

### Example Replay Output for Agent Actions (TypeScript)

Source: https://docs.stagehand.dev/v2/best-practices/build-agent

Provides a concrete example of a Stagehand script generated by the `replay` function, demonstrating how an agent's actions to find stock prices are translated into Playwright and Stagehand commands. This script includes navigation, filling a search bar, and extracting information, with a focus on utilizing Playwright first for efficiency.

```typescript
import { Page, BrowserContext, Stagehand } from "@browserbasehq/stagehand";

export async function main({
  page,
  context,
  stagehand,
}: {
  page: Page; // Playwright Page with act, extract, and observe methods
  context: BrowserContext; // Playwright BrowserContext
  stagehand: Stagehand; // Stagehand instance
}) {
  await page.goto("https://www.google.com");

  // Replay will default to Playwright first to avoid unnecessary LLM calls!
  // If the Playwright action fails, Stagehand AI will take over and self-heal
  await page.act({
    description: "The search combobox where users can type their queries.",
    method: "fill",
    arguments: ["NVDA stock price"],
    selector:
      "xpath=/html/body[1]/div[1]/div[3]/form[1]/div[1]/div[1]/div[1]/div[1]/div[2]/textarea[1]",
  });
  await page.extract(
    "the displayed NVDA stock price in the search suggestions",
  );
  await stagehand.close();
}
```

--------------------------------

### Stagehand Basic Initialization and Action

Source: https://docs.stagehand.dev/v3/references/act

Initializes Stagehand with Browserbase credentials and performs a simple browser action like clicking a button. Requires API key and project ID to be set in environment variables.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

// Initialize with Browserbase (API key and project ID from environment variables)
// Set BROWSERBASE_API_KEY and BROWSERBASE_PROJECT_ID in your environment
const stagehand = new Stagehand({ env: "BROWSERBASE" });
await stagehand.init();
const page = stagehand.context.pages()[0];

await page.goto("https://example.com");

// Simple action
await stagehand.act("click the login button");
```

--------------------------------

### Schema Best Practices: Python

Source: https://docs.stagehand.dev/v2/best-practices/prompting-best-practices

Illustrates implementing schema best practices in Python using Pydantic. It shows how to use descriptive field names, correct types (str, float, bool), and `Field` for detailed descriptions to enhance data extraction accuracy with Stagehand. Contrasts good practices with less effective, generic approaches.

```python
from pydantic import BaseModel, Field

  # Good - Descriptive names, correct types, and helpful descriptions
  class ProductData(BaseModel):
      productTitle: str = Field(description="The main product name displayed on the page")
      priceInDollars: float = Field(description="Current selling price as a number, without currency symbol")
      isInStock: bool = Field(description="Whether the product is available for purchase")

  productData = await page.extract(
    "Extract product information",
    schema=ProductData
  )

  # Bad - Generic names, wrong types, no descriptions
  class Data(BaseModel):
      name: str      # Too generic, no context
      price: str     # Should be float, no context
      stock: str     # Should be bool, no context

  data = await page.extract(
    "Get product details",
    schema=Data
  )
```

--------------------------------

### System Prompt for Agent Tool Instructions

Source: https://docs.stagehand.dev/best-practices/mcp-integrations

This example demonstrates an effective `systemPrompt` configuration for a Stagehand agent. It clearly lists the available tools (web search, database, browser automation) and provides instructions on when and how to use them, guiding the agent's behavior and decision-making.

```typescript
systemPrompt: `You have access to:
1. Web search tools - Use to find current information
2. Database tools - Use to store/retrieve data
3. Browser automation - Use for web interactions

Always search for current information before making decisions.
Store important data for later reference.`

```

--------------------------------

### Initialize StagehandTool in Python

Source: https://docs.stagehand.dev/v3/integrations/crew-ai/configuration

Initializes the StagehandTool using API keys from environment variables. This tool enables agents to interact with web pages. It allows specifying the LLM model and other parameters.

```python
import os
from crewai import Agent, Task, Crew
from crewai_tools import StagehandTool
from stagehand.schemas import AvailableModel

# Get API keys from environment
browserbase_api_key = os.environ.get("BROWSERBASE_API_KEY")
browserbase_project_id = os.environ.get("BROWSERBASE_PROJECT_ID")
model_api_key = os.environ.get("OPENAI_API_KEY")  # or ANTHROPIC_API_KEY

# Initialize the StagehandTool
stagehand_tool = StagehandTool(
    api_key=browserbase_api_key,
    project_id=browserbase_project_id,
    model_api_key=model_api_key,
    model_name=AvailableModel.GPT_4O,  # or AvailableModel.CLAUDE_3_7_SONNET_LATEST
)

# Create an agent with the tool
researcher = Agent(
    role="Web Researcher",
    goal="Find and summarize information from websites",
    backstory="I'm an expert at finding information online.",
    verbose=True,
    tools=[stagehand_tool],
)
```

--------------------------------

### Initialize StagehandTool for CrewAI Agent

Source: https://docs.stagehand.dev/v2/integrations/crew-ai/configuration

Initializes the StagehandTool using environment variables for API keys and selecting a language model. This tool allows CrewAI agents to interact with web browsers.

```python
import os
from crewai import Agent, Task, Crew
from crewai_tools import StagehandTool
from stagehand.schemas import AvailableModel

# Get API keys from environment
browserbase_api_key = os.environ.get("BROWSERBASE_API_KEY")
browserbase_project_id = os.environ.get("BROWSERBASE_PROJECT_ID")
model_api_key = os.environ.get("OPENAI_API_KEY")  # or ANTHROPIC_API_KEY

# Initialize the StagehandTool
stagehand_tool = StagehandTool(
    api_key=browserbase_api_key,
    project_id=browserbase_project_id,
    model_api_key=model_api_key,
    model_name=AvailableModel.GPT_4O,  # or AvailableModel.CLAUDE_3_7_SONNET_LATEST
)
```

--------------------------------

### More Precise Element Targeting in Python

Source: https://docs.stagehand.dev/v2/basics/act

This Python example illustrates techniques for enhancing element selection precision in web automation. It contrasts a broad click command with instructions that incorporate specific context, such as color and location relative to other elements. The snippet also shows how to use `observe()` to preview the target element and conditionally execute the action.

```python
# More precise element targeting
# Instead of:
# await page.act("click the button")

# Use specific context:
# await page.act("click the red 'Delete' button next to the user John Smith")

# Or preview with observe first:
results = await page.observe("click the submit button in the checkout form")
if results and "checkout" in results[0].description:
    await page.act(results[0])
```

--------------------------------

### Agent Execution with Specific Instructions (Python)

Source: https://docs.stagehand.dev/v2/best-practices/prompting-best-practices

Provides Python examples for using `agent.execute` with detailed instructions and step limits. This method ensures the agent understands the task precisely and operates within defined boundaries.

```python
# Good - Detailed instructions
await agent.execute(
  instruction="Find Italian restaurants in Brooklyn that are open after 10pm, have outdoor seating, and are rated 4+ stars. Save the top 3 results.",
  max_steps=25
)

# Bad - Vague instructions
await agent.execute("Find some good restaurants")
```

--------------------------------

### Basic Stagehand Initialization and Page Creation (TypeScript)

Source: https://docs.stagehand.dev/v3/references/context

Demonstrates how to initialize Stagehand with Browserbase environment and create new pages. It shows how to access the context and retrieve all created pages. Ensure BROWSERBASE_API_KEY and BROWSERBASE_PROJECT_ID are set in your environment.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

// Initialize with Browserbase (API key and project ID from environment variables)
// Set BROWSERBASE_API_KEY and BROWSERBASE_PROJECT_ID in your environment
const stagehand = new Stagehand({ env: "BROWSERBASE" });
await stagehand.init();
const context = stagehand.context;

// Create a new page
const page1 = await context.newPage("https://example.com");
console.log("Created page 1");

// Create another page
const page2 = await context.newPage("https://another-site.com");
console.log("Created page 2");

// Get all pages
const allPages = context.pages();
console.log(`Total pages: ${allPages.length}`);

await stagehand.close();
```

--------------------------------

### Stagehand Act Method: Single Actions

Source: https://docs.stagehand.dev/v3/best-practices/prompting-best-practices

Use the `act()` method for performing single, focused actions on web pages. Avoid combining multiple actions into one prompt for better reliability. This method takes a string describing the action.

```typescript
await stagehand.act("click the 'Add to Cart' button");
await stagehand.act("type 'user@example.com' into the email field");

// Bad - Multiple actions combined
// await stagehand.act("fill out the form and submit it");
// await stagehand.act("login with credentials and navigate to dashboard");
```

--------------------------------

### Stagehand Act Method: Descriptive Language

Source: https://docs.stagehand.dev/v3/best-practices/prompting-best-practices

Employ clear and descriptive language in your prompts to unambiguously identify elements. Vague descriptions can lead to incorrect actions.

```typescript
// Good - Clear element identification
await stagehand.act("click the 'Next' button at the bottom of the form");
await stagehand.act("type into the search bar at the top of the page");

// Bad - Vague descriptions
// await stagehand.act("click next");
// await stagehand.act("type into search");
```

--------------------------------

### Deploy Stagehand project to Vercel

Source: https://docs.stagehand.dev/v3/best-practices/deployments

Commands to deploy the Stagehand project to Vercel. The first command performs a preview deployment, while the second deploys to production.

```bash
vercel
vercel --prod
```

--------------------------------

### Navigate Before Agent Task (TypeScript)

Source: https://docs.stagehand.dev/v3/best-practices/prompting-best-practices

Ensures that navigation actions are performed before invoking the agent's task execution. This separates concerns and leads to more predictable agent behavior. Dependencies include the 'page' object for navigation and the 'agent' object for task execution.

```typescript
await page.goto('https://amazon.com');
await agent.execute('Search for wireless headphones under $100 and add the best rated one to cart');
```

--------------------------------

### Intelligent Model Switching in TypeScript and Python

Source: https://docs.stagehand.dev/v2/best-practices/cost-optimization

Automatically fall back to cheaper LLM models for simpler tasks. This function iterates through a list of models from least to most expensive, attempting to execute a prompt with each until successful.

```TypeScript
// Use models from least to most expensive based on task complexity
// See stagehand.dev/evals for performance comparisons
async function smartAct(page: Page, prompt: string) {
  const models = ["cheaper-model", "premium-model"];
  
  for (const model of models) {
    try {
      const stagehand = new Stagehand({ modelName: model });
      await stagehand.init();
      const [action] = await stagehand.page.observe(prompt);
      await stagehand.page.act(action);
      return;
    } catch (error) {
      console.log(`Falling back to ${model}...`);
    }
  }
}
```

```Python
# Use models from least to most expensive based on task complexity
# See stagehand.dev/evals for performance comparisons
async def smart_act(page, prompt: str):
    models = ["cheaper-model", "premium-model"]
    
    for model in models:
        try:
            stagehand = Stagehand(model_name=model)
            await stagehand.init()
            actions = await stagehand.page.observe(prompt)
            action = actions[0]
            await stagehand.page.act(action)
            return
        except Exception:
            print(f"Falling back to {model}...")
```

--------------------------------

### Agent Navigation: Specific vs. Vague Instructions (Python)

Source: https://docs.stagehand.dev/v2/first-steps/ai-rules

Demonstrates effective use of agent.execute for navigation and data extraction by providing specific instructions. Avoids vague commands that can lead to unpredictable behavior. Assumes an 'agent' object is available in the execution context.

```python
# Good: Specific instructions
await agent.execute("Navigate to products page and filter by 'Electronics'")

# Avoid: Vague instructions
await agent.execute("Do some stuff on this page")
```

--------------------------------

### Execute Computer Use Agent Task with Google Gemini

Source: https://docs.stagehand.dev/v3/best-practices/computer-use

Configures and executes a Computer Use Agent using Google's Gemini model. This snippet sets up the agent with the specified model, API key, and a system prompt, then instructs it to perform a complex task involving web navigation, data extraction, and summarization. The `maxSteps` parameter limits the execution to prevent infinite loops.

```typescript
await page.goto("https://www.google.com/");
const agent = stagehand.agent({
    cua: true,
    model: {
        modelName: "google/gemini-2.5-computer-use-preview-10-2025",
        apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY
    },
    systemPrompt: "You are a helpful assistant...",
});

await agent.execute({
    instruction: "Go to Hacker News and find the most controversial post from today, then read the top 3 comments and summarize the debate.",
    maxSteps: 20,
    highlightCursor: true
})
```

--------------------------------

### Stagehand act() - Descriptive Language (TypeScript, Python)

Source: https://docs.stagehand.dev/v2/best-practices/prompting-best-practices

Shows the importance of using clear and descriptive language in Stagehand prompts for accurate element identification. Vague descriptions can lead to unexpected behavior.

```typescript
// Good - Clear element identification
await page.act("click the 'Next' button at the bottom of the form");
await page.act("type into the search bar at the top of the page");

// Bad - Vague descriptions
await page.act("click next");
await page.act("type into search");
```

```python
# Good - Clear element identification
await page.act("click the 'Next' button at the bottom of the form")
await page.act("type into the search bar at the top of the page")

# Bad - Vague descriptions
await page.act("click next")
await page.act("type into search")
```

--------------------------------

### Optimize Browser Session Timeout and Keep-Alive - TypeScript

Source: https://docs.stagehand.dev/v3/best-practices/cost-optimization

Configures Stagehand to use Browserbase with optimized session parameters. It sets a shorter session `timeout` (30 minutes) and enables `keepAlive` to maintain sessions between tasks, potentially reducing infrastructure costs. This requires `browserbaseSessionCreateParams` during Stagehand initialization.

```typescript
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  browserbaseSessionCreateParams: {
    timeout: 1800, // 30 minutes instead of default 1 hour
    keepAlive: true, // Keep session alive between tasks
  }
});
```

--------------------------------

### Conditional Page Creation and Management

Source: https://docs.stagehand.dev/v3/references/context

This pattern demonstrates how to conditionally create a new page only if needed and how to check the number of open pages. It helps in managing resources and reacting to dynamic conditions.

```typescript
// Only create a page if needed
if (needsDashboard) {
  const dashboard = await context.newPage("https://example.com/dashboard");
  context.setActivePage(dashboard);
  await stagehand.act("generate report");
}

// Check if we have multiple pages
if (context.pages().length > 1) {
  console.log("Multiple tabs open");
}
```

--------------------------------

### Initialize Stagehand with Anthropic Claude Model

Source: https://docs.stagehand.dev/v3/configuration/models

Initializes the Stagehand SDK with the Anthropic Claude-haiku-4-5 model. It requires the `ANTHROPIC_API_KEY` to be set in the environment. The `Stagehand` class is imported from '@browserbasehq/stagehand'.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "BROWSERBASE",
  model: "anthropic/claude-haiku-4-5"
  // API key auto-loads from ANTHROPIC_API_KEY - set in your .env
});

await stagehand.init();
```

--------------------------------

### Stagehand Page Management and Iteration (TypeScript)

Source: https://docs.stagehand.dev/v3/references/context

Shows how to create multiple pages simultaneously using Promise.all and manage them within Stagehand. This snippet demonstrates retrieving the currently active page and iterating through all opened pages to log their URLs and titles.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({ env: "LOCAL" });
await stagehand.init();
const context = stagehand.context;

// Create multiple pages
const pages = await Promise.all([
  context.newPage("https://site1.com"),
  context.newPage("https://site2.com"),
  context.newPage("https://site3.com"),
]);

console.log(`Opened ${pages.length} pages`);

// Get the active page
const active = context.activePage();
console.log(`Active page URL: ${active?.url()}`);

// Iterate through all pages
for (const page of context.pages()) {
  console.log(`Page URL: ${page.url()}`);
  console.log(`Page title: ${await page.title()}`);
}

await stagehand.close();
```

--------------------------------

### Clone and Build Browserbase MCP Server (Bash)

Source: https://docs.stagehand.dev/v2/integrations/mcp/setup

These bash commands are used to clone the Browserbase MCP Server repository from GitHub, navigate into the directory, and install dependencies along with building the project for local development.

```bash
# Clone the Repo
git clone https://github.com/browserbase/mcp-server-browserbase.git
cd mcp-server-browserbase

# Install the dependencies and build the project
npm install && npm run build
```

--------------------------------

### Initialize Stagehand on Browserbase

Source: https://docs.stagehand.dev/v3/references/stagehand

Initializes Stagehand for use with Browserbase's remote browsers. It requires API keys and project IDs for authentication and specifies a model for operations. The example shows navigating to a page and extracting its title.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

// Remote browser on Browserbase
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  apiKey: process.env.BROWSERBASE_API_KEY,
  projectId: process.env.BROWSERBASE_PROJECT_ID,
  model: "anthropic/claude-3-5-sonnet-20241022"
});

await stagehand.init();
const page = stagehand.context.pages()[0];

await page.goto("https://example.com");
const data = await stagehand.extract("get page title", z.object({
  title: z.string()
}));

await stagehand.close();
```

--------------------------------

### Stagehand act() - Element Types vs. Colors (TypeScript, Python)

Source: https://docs.stagehand.dev/v2/best-practices/prompting-best-practices

Illustrates how to use element types and descriptive text for Stagehand prompts instead of visual attributes like color. This improves robustness as element appearances can change.

```typescript
// Good - Element types and descriptive text
await page.act("click the 'Sign In' button");
await page.act("type into the email input field");

// Bad - Color-based descriptions
await page.act("click the blue button");
await page.act("type into the white input");
```

```python
# Good - Element types and descriptive text
await page.act("click the 'Sign In' button")
await page.act("type into the email input field")

# Bad - Color-based descriptions
await page.act("click the blue button")
await page.act("type into the white input")
```

--------------------------------

### Initialize Stagehand Session and Get Configuration (TypeScript, Python)

Source: https://docs.stagehand.dev/v2/configuration/browser

Calls `stagehand.init()` to initialize a session and retrieves configuration information. The result object contains details like `debugUrl`, `sessionUrl`, and `sessionId` for managing the browser session. This method is asynchronous and should be awaited.

```typescript
const result = await stagehand.init();
console.log(result);
```

```python
result = await stagehand.init()
print(result)
```

--------------------------------

### Getting the Initiating Frame

Source: https://docs.stagehand.dev/v3/references/response

Returns the Stagehand `Frame` object that initiated the navigation. Returns null if the frame is no longer available. This is a synchronous operation.

```typescript
response.frame(): Frame | null
```

--------------------------------

### Initialize Stagehand with Google LLM (TypeScript, Python)

Source: https://docs.stagehand.dev/v2/configuration/models

Initializes the Stagehand client for Google's Gemini model. Requires an API key from the GOOGLE_API_KEY environment variable. This example demonstrates setup in both TypeScript and Python.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  modelName: "google/gemini-2.5-flash",
  modelClientOptions: {
    apiKey: process.env.GOOGLE_API_KEY,
  },
});
```

```python
import os
from stagehand import Stagehand

stagehand = Stagehand(
    model_name="google/gemini-2.5-flash",
    model_api_key=os.getenv("GOOGLE_API_KEY")
)
```

--------------------------------

### Handle Non-Network Navigations (Data URLs) in TypeScript

Source: https://docs.stagehand.dev/v3/references/response

This TypeScript example shows how to handle non-network navigations, specifically those using data URLs. It uses `page.goto()` with a data URL and checks if the result is `null`. A `null` result indicates no network response, which is typical for data URLs, allowing for alternative processing logic.

```typescript
const result = await page.goto("data:text/html,<p>inline</p>");

if (result === null) {
  console.log("No network response (data URL)");
} else {
  // Process as usual
}
```

--------------------------------

### Compare First Run Exploration vs Subsequent Cached Runs

Source: https://docs.stagehand.dev/best-practices/deterministic-agent

This code snippet illustrates the difference between the first execution of an agent workflow (which involves exploration and LLM inference) and subsequent runs that utilize the cache. It measures and logs the execution time for the first run, highlighting the performance benefits of caching. Dependencies include `@browserbasehq/stagehand` and environment variables for API keys. The input is a search instruction.

```javascript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "BROWSERBASE",
  cacheDir: "cache/github-search" // Enable caching
});

await stagehand.init();
const page = stagehand.context.pages()[0];

await page.goto("https://github.com");

const agent = stagehand.agent({
  cua: true,
  model: {
    modelName: "google/gemini-2.5-computer-use-preview-10-2025",
    apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY
  },
  systemPrompt: "You are a helpful assistant that can use a web browser.",
});

console.log("First run: Exploring with agent...");
const startTime = Date.now();

const result = await agent.execute({
  instruction: "Search for 'stagehand' and click the first repository result",
  maxSteps: 10
});

const duration = Date.now() - startTime;
console.log(`First run completed in ${duration}ms`);
console.log(`Actions: ${result.actions.length}`);
console.log(`Status: ${result.success}`);

await stagehand.close();

// Output (example):
// First run completed in 25000ms
// Actions: 8
// Status: true

```

--------------------------------

### Initialize Stagehand Instance

Source: https://docs.stagehand.dev/v3/references/stagehand

Initializes the Stagehand instance and launches the browser. This method must be called before any other Stagehand methods.

```typescript
await stagehand.init(): Promise<void>
```

--------------------------------

### Setting Step Limits for Agent Tasks (Python)

Source: https://docs.stagehand.dev/v2/best-practices/prompting-best-practices

Explains and shows in Python how to configure the `max_steps` parameter for `agent.execute` according to the intricacy of the task. This helps manage resource allocation and execution time effectively.

```python
# Simple task - fewer steps
await agent.execute(
  instruction="Subscribe to the newsletter with email 'user@example.com'",
  max_steps=10
)

# Complex task - more steps
await agent.execute(
  instruction="Research and compare 5 project management tools with pricing and features",
  max_steps=50
)
```

--------------------------------

### Stagehand act() - Action Verbs (TypeScript, Python)

Source: https://docs.stagehand.dev/v2/best-practices/prompting-best-practices

Explains the appropriate action verbs to use with Stagehand's `act()` method, such as 'click', 'type', 'select', 'check/uncheck', and 'upload'. Using the correct verb ensures predictable actions.

```typescript
// Good
await page.act("click the submit button");
await page.act("select 'Option 1' from dropdown");

// Bad
await page.act("click submit");
await page.act("choose option 1");
```

```python
# Good
await page.act("click the submit button")
await page.act("select 'Option 1' from dropdown")

# Bad
await page.act("click submit")
await page.act("choose option 1")
```

--------------------------------

### Install Vercel AI SDK and Amazon Bedrock Provider

Source: https://docs.stagehand.dev/v2/configuration/models

Installs the necessary packages for using the Vercel AI SDK with the Amazon Bedrock provider. This command is applicable for npm, pnpm, and yarn package managers.

```bash
npm install ai @ai-sdk/amazon-bedrock
```

```bash
pnpm install ai @ai-sdk/amazon-bedrock
```

```bash
yarn add ai @ai-sdk/amazon-bedrock
```

--------------------------------

### Agent Execution with Specific Instructions (TypeScript)

Source: https://docs.stagehand.dev/v2/best-practices/prompting-best-practices

Illustrates how to provide highly specific and detailed instructions to the `agent.execute` method in TypeScript. Including parameters like `instruction` and `maxSteps` improves the agent's performance and predictability.

```typescript
// Good - Detailed instructions
await agent.execute({
  instruction: "Find Italian restaurants in Brooklyn that are open after 10pm, have outdoor seating, and are rated 4+ stars. Save the top 3 results.",
  maxSteps: 25
});

// Bad - Vague instructions
await agent.execute("Find some good restaurants");
```

--------------------------------

### Set Appropriate Timeouts - TypeScript

Source: https://docs.stagehand.dev/v2/best-practices/speed-optimization

Optimizes performance by setting custom timeouts for Stagehand operations. Shorter timeouts are used for simple actions to avoid unnecessary waiting, while page navigation can use optimized `waitUntil` and `timeout` parameters.

```typescript
// Simple actions - reduce action timeout
await page.act({
  instruction: "Click the login button",
  actTimeout: 5000  // Default is 30000ms, reduce for simple clicks
});

// Complex page loads - optimize navigation
await page.goto("https://heavy-spa.com", {
  waitUntil: "domcontentloaded", // Don't wait for all resources
  timeout: 15000 // Shorter than default 30s
});
```

--------------------------------

### Stagehand act() - Single Actions (TypeScript, Python)

Source: https://docs.stagehand.dev/v2/best-practices/prompting-best-practices

Demonstrates the correct usage of the `act()` method for single, specific actions in Stagehand. It contrasts this with incorrect examples that combine multiple actions, which can lead to unreliability.

```typescript
// Good - Single, specific actions
await page.act("click the 'Add to Cart' button");
await page.act("type 'user@example.com' into the email field");

// Bad - Multiple actions combined
await page.act("fill out the form and submit it");
await page.act("login with credentials and navigate to dashboard");
```

```python
# Good - Single, specific actions
await page.act("click the 'Add to Cart' button")
await page.act("type 'user@example.com' into the email field")

# Bad - Multiple actions combined
await page.act("fill out the form and submit it")
await page.act("login with credentials and navigate to dashboard")
```

--------------------------------

### Timeout Configuration for Actions and Navigation - TypeScript

Source: https://docs.stagehand.dev/v3/best-practices/speed-optimization

Sets appropriate timeouts for Stagehand actions and page navigation. Shorter timeouts are used for simple operations, while longer ones are configured for complex page loads, improving efficiency.

```typescript
// Simple actions - reduce action timeout
await stagehand.act("Click the login button", {
  timeout: 5000  // Default is 30000ms, reduce for simple clicks
});

// Complex page loads - optimize navigation
const page = stagehand.context.pages()[0];
await page.goto("https://heavy-spa.com", {
  waitUntil: "domcontentloaded", // Don't wait for all resources
  timeout: 15000 // Shorter than default 30s
});
```

--------------------------------

### Navigate and Click with act()

Source: https://docs.stagehand.dev/v3/basics/act

This example shows the complete flow of navigating to a specific URL using page.goto() and then performing a click action using stagehand.act(). It highlights the typical usage pattern for interacting with web pages.

```typescript
await page.goto("https://example-store.com");
await stagehand.act("click the add to cart button");
```

--------------------------------

### Plan then Execute Workflow with observe() and act()

Source: https://docs.stagehand.dev/basics/observe

This example illustrates a best practice: first using observe() to discover all necessary actions (like form fields) and then iterating through them to execute each action using act(). This approach avoids repeated LLM calls, making the process 2-3x faster.

```javascript
const formFields = await stagehand.observe("find all form input fields");

for (const field of formFields) {
  await stagehand.act(field); // No LLM call
}
```

--------------------------------

### Retrieve Active or First Page from Context

Source: https://docs.stagehand.dev/v3/references/context

Demonstrates how to get the currently active page using `context.activePage()` or retrieve the first page created in the context using `context.pages()[0]`.

```typescript
// Get the active page
const activePage = stagehand.context.activePage();

// Or get the first page directly
const firstPage = stagehand.context.pages()[0];
```

--------------------------------

### Set Appropriate Timeouts - Python

Source: https://docs.stagehand.dev/v2/best-practices/speed-optimization

Optimizes performance by setting custom timeouts for Stagehand operations. Shorter timeouts are used for simple actions to avoid unnecessary waiting, while page navigation can use optimized `wait_until` and `timeout` parameters.

```python
# Simple actions - reduce action timeout
await page.act("Click button", act_timeout=5000)


# Complex page loads - optimize navigation
await page.goto("https://heavy-spa.com", 
    wait_until="domcontentloaded",
    timeout=15000
)
```

--------------------------------

### Extract Data with Natural Language Prompt (TypeScript)

Source: https://docs.stagehand.dev/v3/basics/extract

This snippet demonstrates the basic usage of the `extract()` function with a natural language prompt to retrieve specific information from a webpage. It returns a promise that resolves to the extracted data.

```typescript
await stagehand.extract("extract the name of the repository");
```

```typescript
const result = await stagehand.extract("extract the product details");
```

--------------------------------

### Initialize Stagehand with Async Context Manager or Manual Mode (Python)

Source: https://docs.stagehand.dev/v2/first-steps/ai-rules

Demonstrates how to initialize Stagehand using an asynchronous context manager for automatic resource management or through manual initialization and closing. It requires environment variables for API keys and project IDs.

```python
from stagehand import Stagehand, StagehandConfig
import asyncio
import os
from dotenv import load_dotenv

load_dotenv()

async def main():
    config = StagehandConfig(
        env="BROWSERBASE",  # or "LOCAL"
        api_key=os.getenv("BROWSERBASE_API_KEY"),
        project_id=os.getenv("BROWSERBASE_PROJECT_ID"),
        model_name="google/gemini-2.5-flash-preview-05-20",
        model_api_key=os.getenv("MODEL_API_KEY"),
    )
    
    # Recommended: Use as async context manager
    async with Stagehand(config) as stagehand:
        page = stagehand.page
        # Your automation code here
        
    # Alternative: Manual initialization
    stagehand = Stagehand(config)
    await stagehand.init()
    page = stagehand.page
    # Your automation code here
    await stagehand.close()

if __name__ == "__main__":
    asyncio.run(main())
```

--------------------------------

### Initialize Stagehand with Vercel AI SDK and Amazon Bedrock (TypeScript)

Source: https://docs.stagehand.dev/v2/configuration/models

Initializes Stagehand using a custom client from the Vercel AI SDK, specifically configured for Amazon Bedrock. This requires importing the necessary SDK components and providing the model identifier.

```typescript
// Install/import the provider you want to use.
// For example, to use OpenAI, import `openai` from @ai-sdk/openai
import { bedrock } from "@ai-sdk/amazon-bedrock";
import { AISdkClient } from "./external_clients/aisdk";

const stagehand = new Stagehand({
  llmClient: new AISdkClient({
	model: bedrock("anthropic.claude-3-7-sonnet-20250219-v1:0"),
  }),
});
```

--------------------------------

### Performance Tracking with TypeScript and Python

Source: https://docs.stagehand.dev/v2/best-practices/speed-optimization

A performance tracking utility that measures the duration of actions performed via page.act. It stores these durations in a map keyed by the action prompt and provides a method to retrieve the average time for a given prompt. The tracker requires a Page object for performing actions and uses built-in timing mechanisms.

```typescript
class PerformanceTracker {
  private speedMetrics: Map<string, number[]> = new Map();

  async timedAct(page: Page, prompt: string): Promise<ActResult> {
    const start = Date.now();
    const result = await page.act(prompt);
    const duration = Date.now() - start;
    
    if (!this.speedMetrics.has(prompt)) {
      this.speedMetrics.set(prompt, []);
    }
    this.speedMetrics.get(prompt)!.push(duration);
    
    console.log(`Action "${prompt}" took ${duration}ms`);
    return result;
  }

  getAverageTime(prompt: string): number {
    const times = this.speedMetrics.get(prompt) || [];
    return times.reduce((a, b) => a + b, 0) / times.length;
  }
}
```

```python
import time
from collections import defaultdict

class PerformanceTracker:
    def __init__(self):
        self.speed_metrics = defaultdict(list)
    
    async def timed_act(self, page, prompt: str):
        start = time.time()
        result = await page.act(prompt)
        duration = (time.time() - start) * 1000  # Convert to ms
        
        self.speed_metrics[prompt].append(duration)
        print(f'Action "{prompt}" took {duration:.0f}ms')
        return result
    
    def get_average_time(self, prompt: str) -> float:
        times = self.speed_metrics[prompt]
        return sum(times) / len(times) if times else 0
```

--------------------------------

### Extract Apartment Listings with Context (Python)

Source: https://docs.stagehand.dev/v2/basics/extract

Extracts apartment listings with address, price, and square footage using Pydantic models for structured data extraction in Python. This approach defines data structures to ensure accurate data retrieval.

```python
from pydantic import BaseModel, Field

class Apartment(BaseModel):
 address: str = Field(..., description="the address of the apartment")
 price: str = Field(..., description="the price of the apartment")
 square_feet: str = Field(..., description="the square footage of the apartment")

class Apartments(BaseModel):
 list_of_apartments: list[Apartment]

apartments = await page.extract(
    "Extract ALL the apartment listings and their details as a list. For each apartment, include: the address of the apartment, the price of the apartment, and the square footage of the apartment",
    schema=Apartments
)

```

--------------------------------

### Execute Computer Use Agent Task with Anthropic Claude

Source: https://docs.stagehand.dev/v3/best-practices/computer-use

Configures and executes a Computer Use Agent using Anthropic's Claude model. This example demonstrates setting up the agent with Anthropic's specific model name and API key, along with a system prompt. The `execute` method is then called with a detailed instruction and step limit, ensuring controlled agent behavior.

```typescript
await page.goto("https://www.google.com/");
const agent = stagehand.agent({
    cua: true,
    model: {
        modelName: "anthropic/claude-sonnet-4-20250514",
        apiKey: process.env.ANTHROPIC_API_KEY
    },
    systemPrompt: "You are a helpful assistant...",
});

await agent.execute({
    instruction: "Go to Hacker News and find the most controversial post from today, then read the top 3 comments and summarize the debate.",
    maxSteps: 20,
    highlightCursor: true
})
```

--------------------------------

### Compare First Run (Exploration) vs Cached Stagehand Agent

Source: https://docs.stagehand.dev/v3/best-practices/deterministic-agent

Demonstrates the performance difference between the first execution of an agent workflow (using LLM inference) and subsequent executions (using cached actions). The first run is slower and consumes tokens, while cached runs are significantly faster with no token cost. Measure execution time to observe the caching benefit.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "BROWSERBASE",
  cacheDir: "cache/github-search" // Enable caching
});

await stagehand.init();
const page = stagehand.context.pages()[0];

await page.goto("https://github.com");

const agent = stagehand.agent({
  cua: true,
  model: {
    modelName: "google/gemini-2.5-computer-use-preview-10-2025",
    apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY
  },
  systemPrompt: "You are a helpful assistant that can use a web browser.",
});

console.log("First run: Exploring with agent...");
const startTime = Date.now();

const result = await agent.execute({
  instruction: "Search for 'stagehand' and click the first repository result",
  maxSteps: 10
});

const duration = Date.now() - startTime;
console.log(`First run completed in ${duration}ms`);
console.log(`Actions: ${result.actions.length}`);
console.log(`Status: ${result.success}`);

await stagehand.close();

// Output (example):
// First run completed in 25000ms
// Actions: 8
// Status: true
```

--------------------------------

### Setting Step Limits for Agent Tasks (TypeScript)

Source: https://docs.stagehand.dev/v2/best-practices/prompting-best-practices

Demonstrates how to set appropriate `maxSteps` for the `agent.execute` method in TypeScript based on task complexity. Simple tasks require fewer steps, while complex research tasks need more.

```typescript
// Simple task - fewer steps
await agent.execute({
  instruction: "Subscribe to the newsletter with email 'user@example.com'",
  maxSteps: 10
});

// Complex task - more steps  
await agent.execute({
  instruction: "Research and compare 5 project management tools with pricing and features",
  maxSteps: 50
});
```

--------------------------------

### Provide Clear System Prompts for Agent Instructions in TypeScript

Source: https://docs.stagehand.dev/v3/best-practices/mcp-integrations

This code presents two examples of system prompts for Stagehand agents, highlighting the difference between good and poor instructions. The 'Good Instructions' example clearly lists available tools and provides strategic guidance, while the 'Poor Instructions' example is overly simplistic.

```typescript
systemPrompt: `You have access to:
1. Web search tools - Use to find current information
2. Database tools - Use to store/retrieve data
3. Browser automation - Use for web interactions

Always search for current information before making decisions.
Store important data for later reference.`
```

```typescript
systemPrompt: "You can search and save data."
```

--------------------------------

### Parameterized Agent Workflows

Source: https://docs.stagehand.dev/best-practices/deterministic-agent

Illustrates how to create reusable agent workflows using parameters. The `executeLogin` function accepts username and password, initializes Stagehand, navigates to a login page, and executes an agent instruction with these parameters. Subsequent calls with different credentials reuse the cached workflow structure.

```typescript
async function executeLogin(username: string, password: string) {
  const stagehand = new Stagehand({
    env: "BROWSERBASE",
    cacheDir: "cache/login"
  });

  await stagehand.init();
  const page = stagehand.context.pages()[0];

  await page.goto("https://example.com/login");

  const agent = stagehand.agent({
    model: "anthropic/claude-sonnet-4-20250514"
  });

  // Variables work with caching
  const result = await agent.execute({
    instruction: `Fill in username with "${username}" and password with "${password}", then click submit`,
    maxSteps: 5
  });

  await stagehand.close();
  return result.success;
}

// First user: Caches the workflow
await executeLogin("user1@example.com", "password123");

// Second user: Reuses cached workflow structure
await executeLogin("user2@example.com", "differentpass");
```

--------------------------------

### Initialize Stagehand and Browser Session

Source: https://docs.stagehand.dev/v2/first-steps/ai-rules

Initializes the Stagehand library and sets up a browser session using Playwright. It provides access to enhanced Page and BrowserContext objects. Dependencies include `@browserbasehq/stagehand`.

```typescript
import { Stagehand, Page, BrowserContext } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "BROWSERBASE"
});

await stagehand.init();

const page = stagehand.page; // Playwright Page with act, extract, and observe methods

const context = stagehand.context; // Playwright BrowserContext
```

--------------------------------

### TypeScript: Web Search and Browser Automation with MCP

Source: https://docs.stagehand.dev/v3/best-practices/mcp-integrations

Shows how to configure a Stagehand agent to first perform a web search and then use a browser to complete tasks based on the search results. Requires an Exa API key for web searching capabilities.

```typescript
const agent = stagehand.agent({
  integrations: [`https://mcp.exa.ai/mcp?exaApiKey=${process.env.EXA_API_KEY}`],
  systemPrompt: `First search for current information, then use the browser to complete tasks based on what you find.`
});

await agent.execute("Find the best laptop deals for 2025 and navigate to purchase the top recommendation");
```

--------------------------------

### Initialize Stagehand with Ollama Llama Model

Source: https://docs.stagehand.dev/v3/configuration/models

Initializes the Stagehand SDK with the Ollama Llama3.2 model. No API key is required for this configuration. The `Stagehand` class is imported from '@browserbasehq/stagehand'.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "BROWSERBASE",
  model: "ollama/llama3.2"
  // No API key required
});

await stagehand.init();
```

--------------------------------

### Execute Browser Task with Stagehand and Computer Use Model (Python)

Source: https://docs.stagehand.dev/v2/best-practices/build-agent

This Python snippet shows how to control a browser and execute a task using Stagehand with a computer use model. It navigates to a specific URL and then instructs the agent to extract the top contributor's username. This requires the Stagehand Python library and a compatible browser automation environment.

```python
await page.goto("https://github.com/browserbase/stagehand-python")

# Create a Computer Use agent with just one line of code!
agent = stagehand.agent(
    model="computer-use-preview"
)

# Use the agent to execute a task
result = await agent.execute("Extract the top contributor's username")
print(result)
```

--------------------------------

### Good Agent Instructions with Tool Descriptions (TypeScript)

Source: https://docs.stagehand.dev/v2/best-practices/mcp-integrations

This TypeScript code snippet illustrates well-structured agent instructions that clearly enumerate the available tools (web search, database, browser automation) and provide guidance on their usage. This practice helps the agent understand and utilize its capabilities effectively.

```typescript
instructions: `You have access to:
1. Web search tools - Use to find current information
2. Database tools - Use to store/retrieve data
3. Browser automation - Use for web interactions

Always search for current information before making decisions.
Store important data for later reference.`
```

--------------------------------

### Prompt-only Extraction (Python)

Source: https://docs.stagehand.dev/v2/basics/extract

Demonstrates calling the `extract` function with just a natural language prompt in Python, yielding a string result.

```python
result = await page.extract("extract the name of the repository")
```

--------------------------------

### Sequential Actions with act()

Source: https://docs.stagehand.dev/v3/basics/act

This TypeScript example demonstrates breaking down a multi-step task into individual actions using multiple calls to stagehand.act(). This approach ensures clarity and maintainability in automation scripts.

```typescript
// Break it into single-step actions
await stagehand.act("open the filters panel");
await stagehand.act("choose 4-star rating");
await stagehand.act("click the apply button");
```

--------------------------------

### Enable Basic Auto-Caching with Stagehand Agent

Source: https://docs.stagehand.dev/best-practices/deterministic-agent

This snippet demonstrates how to initialize Stagehand with auto-caching enabled by specifying the `cacheDir` option. It then sets up an agent to execute a task. The first run will involve LLM inference, while subsequent runs will utilize the cache for faster execution. Dependencies include `@browserbasehq/stagehand`. Inputs are agent instructions and configuration; outputs are execution results.

```javascript
import { Stagehand } from "@browserbasehq/stagehand";

// Enable auto-caching
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  cacheDir: "agent-cache" // Automatic caching enabled
});

await stagehand.init();
const page = stagehand.context.pages()[0];

await page.goto("https://example.com");

const agent = stagehand.agent({
  cua: true,
  model: {
    modelName: "google/gemini-2.5-computer-use-preview-10-2025",
    apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY
  },
  systemPrompt: "You are a helpful assistant that can use a web browser.",
});

// First run: Uses LLM inference (~20-30 seconds, ~50,000 tokens)
// Subsequent runs: Uses cached actions (~2-3 seconds, 0 tokens)
const result = await agent.execute({
  instruction: "Find the login form, fill in username 'demo' and password 'test123', then click submit",
  maxSteps: 10
});

console.log("Completed:", result.success);
console.log("Actions taken:", result.actions.length);

await stagehand.close();

```

--------------------------------

### Configure Cron Job in vercel.json

Source: https://docs.stagehand.dev/v3/best-practices/deployments

This JSON configuration extends the vercel.json file to schedule a Vercel function to run at a specific interval. It sets a maximum duration for the function and defines a cron schedule. The input is the vercel.json file, and the output is the updated configuration.

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "functions": {
    "api/run.ts": {
      "maxDuration": 60
    }
  },
  "crons": [
    { "path": "/api/run", "schedule": "0 * * * *" }
  ]
}
```

--------------------------------

### Create and Execute a Computer Use Agent (TypeScript)

Source: https://docs.stagehand.dev/basics/agent

This code shows how to initialize a Stagehand agent configured for computer use, specifying a model (e.g., Google Gemini), API key, and system prompt. It then executes a complex instruction with options like max steps and cursor highlighting. Dependencies include 'stagehand' and environment variables for API keys.

```typescript
const agent = stagehand.agent({
    cua: true,
    model: {
        modelName: "google/gemini-2.5-computer-use-preview-10-2025",
        apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY
    },
    systemPrompt: "You are a helpful assistant...",
});

await agent.execute({
    instruction: "Go to Hacker News and find the most controversial post from today, then read the top 3 comments and summarize the debate.",
    maxSteps: 20,
    highlightCursor: true
})
```

--------------------------------

### Subsequent Script Runs with Caching

Source: https://docs.stagehand.dev/best-practices/deterministic-agent

Demonstrates how to run the same script again, utilizing the cache for faster execution. It initializes Stagehand with a specific cache directory, performs a web action, and logs the duration and success of the subsequent run, highlighting the speed improvement.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "BROWSERBASE",
  cacheDir: "cache/github-search" // Same cache directory
});

await stagehand.init();
const page = stagehand.context.pages()[0];

await page.goto("https://github.com");

const agent = stagehand.agent({
  cua: true,
  model: {
    modelName: "google/gemini-2.5-computer-use-preview-10-2025",
    apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY
  },
  systemPrompt: "You are a helpful assistant that can use a web browser.",
});

console.log("Subsequent run: Using cached actions...");
const startTime = Date.now();

const result = await agent.execute({
  instruction: "Search for 'stagehand' and click the first repository result",
  maxSteps: 10
});

const duration = Date.now() - startTime;
console.log(`Subsequent run completed in ${duration}ms`);
console.log(`Actions: ${result.actions.length}`);
console.log(`Status: ${result.success}`);

await stagehand.close();
```

--------------------------------

### Update Agent Execute Options from v2 to v3

Source: https://docs.stagehand.dev/v3/migrations/v2

Illustrates how to update agent execution calls in Stagehand v3, removing deprecated options like `autoScreenshot`, `waitBetweenActions`, and `context`. It shows how to integrate context into `systemPrompt` and utilize new options like `highlightCursor` for improved functionality.

```typescript
await agent.execute({
  instruction: "task",
  autoScreenshot: true,
  waitBetweenActions: 1000,
  context: "additional context"
});
```

```typescript
const agent = stagehand.agent({
  model: "google/gemini-2.5-computer-use-preview-10-2025",
  systemPrompt: "Your context here."  // Move context to systemPrompt
});

await agent.execute({
  instruction: "task",
  highlightCursor: true  // Use new option for visual feedback
});
```

--------------------------------

### Execute Agent Task with Specific Instructions (TypeScript)

Source: https://docs.stagehand.dev/v3/best-practices/prompting-best-practices

Demonstrates how to provide detailed and specific instructions to the agent for executing a task. This improves the accuracy and relevance of the agent's response. The 'agent.execute' function takes an object with 'instruction' and 'maxSteps' properties.

```typescript
await agent.execute({
  instruction: "Find Italian restaurants in Brooklyn that are open after 10pm, have outdoor seating, and are rated 4+ stars. Save the top 3 results.",
  maxSteps: 25
});
```

--------------------------------

### Install @ai-sdk/amazon-bedrock for bun

Source: https://docs.stagehand.dev/v3/configuration/models

Installs the Amazon Bedrock provider for the Vercel AI SDK using bun. This is the first step to integrate Amazon Bedrock models with Stagehand.

```bash
bun add @ai-sdk/amazon-bedrock
```

--------------------------------

### Observe Specific Element Types (TypeScript)

Source: https://docs.stagehand.dev/v2/best-practices/prompting-best-practices

Demonstrates how to use the `page.observe` method with specific element types for better results. This approach is more reliable than using vague descriptions.

```typescript
// Good - Specific element types
const submitButtons = await page.observe("Find submit button in the form");
const dropdowns = await page.observe("Find the state dropdown menu");

// Bad - Too vague
const elements = await page.observe("Find submit stuff");
const things = await page.observe("Find state selection");
```

--------------------------------

### Initialize Stagehand Locally

Source: https://docs.stagehand.dev/v3/references/stagehand

Initializes Stagehand for local browser execution. This setup is suitable for development and testing, allowing direct interaction with a local browser instance. The example demonstrates navigating to a page and performing a click action.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

// Local browser
const stagehand = new Stagehand({
  env: "LOCAL",
  model: "openai/gpt-4o"
});

await stagehand.init();
const page = stagehand.context.pages()[0];

// Use the page
await page.goto("https://example.com");
await stagehand.act("click the login button");

// Cleanup
await stagehand.close();
```

--------------------------------

### Initialize Stagehand with Perplexity Sonar Model

Source: https://docs.stagehand.dev/v3/configuration/models

Initializes the Stagehand SDK with the Perplexity Sonar-reasoning model. It requires the `PERPLEXITY_API_KEY` to be set in the environment. The `Stagehand` class is imported from '@browserbasehq/stagehand'.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "BROWSERBASE",
  model: "perplexity/sonar-reasoning"
  // API key auto-loads from PERPLEXITY_API_KEY - set in your .env
});

await stagehand.init();
```

--------------------------------

### Handle Page Creation Errors with Try-Catch

Source: https://docs.stagehand.dev/v3/references/context

This example shows how to use a try-catch block to handle potential errors during page creation, such as timeouts or CDP errors. It ensures robust error handling for page operations.

```typescript
try {
  const page = await context.newPage("https://example.com");
} catch (error) {
  console.error("Failed to create page:", error.message);
}
```

--------------------------------

### Stagehand Basic Usage Example (TypeScript)

Source: https://docs.stagehand.dev/v3/first-steps/installation

Demonstrates how to initialize Stagehand, navigate to a webpage, perform an action using natural language, extract structured data with a Zod schema, and close the Stagehand context. Requires Node.js and the @browserbasehq/stagehand package.

```typescript
import "dotenv/config";
import { Stagehand } from "@browserbasehq/stagehand";
import { z } from "zod/v3";

async function main() {
  const stagehand = new Stagehand({
    env: "BROWSERBASE"
  });

  await stagehand.init();
  const page = stagehand.context.pages()[0];

  await page.goto("https://example.com");

  // Act on the page
  await stagehand.act("Click the learn more button");

  // Extract structured data
  const description = await stagehand.extract("extract the description", z.string());

  console.log(description);
  await stagehand.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
```

--------------------------------

### Stagehand Metrics API: v2 vs v3

Source: https://docs.stagehand.dev/v3/migrations/v2

Compares the Metrics API initialization between Stagehand v2 and v3. In v3, the Metrics API is asynchronous and returns a promise.

```typescript
const metrics = stagehand.metrics;
```

```typescript
const metrics = await stagehand.metrics;
```

--------------------------------

### Stagehand Web Search and Browser Automation Example (Node.js)

Source: https://docs.stagehand.dev/best-practices/mcp-integrations

This example demonstrates how to configure a Stagehand agent to perform web searches and then use browser automation to complete a task. It requires an EXA API key and uses the `stagehand.agent` constructor with a system prompt.

```javascript
const agent = stagehand.agent({
  integrations: [`https://mcp.exa.ai/mcp?exaApiKey=${process.env.EXA_API_KEY}`],
  systemPrompt: `First search for current information, then use the browser to complete tasks based on what you find.`
});

await agent.execute("Find the best laptop deals for 2025 and navigate to purchase the top recommendation");

```

--------------------------------

### Browserbase SDK - Create Session

Source: https://docs.stagehand.dev/configuration/browser

Demonstrates creating a Browserbase session directly using the Browserbase SDK, allowing for management of sessions independently of Stagehand. Requires an API key and Project ID.

```javascript
import { Browserbase } from "@browserbasehq/sdk";

const bb = new Browserbase({
  apiKey: process.env.BROWSERBASE_API_KEY!,
});

const session = await bb.sessions.create({
  projectId: process.env.BROWSERBASE_PROJECT_ID!,
  // Add configuration options here
});
```

--------------------------------

### Stagehand Act Method: Element Identification

Source: https://docs.stagehand.dev/v3/best-practices/prompting-best-practices

Identify elements by their type and function rather than visual attributes like color to ensure prompts are robust against visual changes. Use descriptive text for clarity.

```typescript
// Good - Element types and descriptive text
await stagehand.act("click the 'Sign In' button");
await stagehand.act("type into the email input field");

// Bad - Color-based descriptions
// await stagehand.act("click the blue button");
// await stagehand.act("type into the white input");
```

--------------------------------

### Create a New Page with URL (TypeScript)

Source: https://docs.stagehand.dev/v3/references/context

Creates a new browser page (tab) and optionally navigates it to a specified URL. The new page automatically becomes the active page.

```typescript
await context.newPage(url?: string): Promise<Page>
```

--------------------------------

### Locator Type Method Signature in TypeScript

Source: https://docs.stagehand.dev/v3/references/locator

Details the `type()` method for inputting text character by character, with an optional delay. It accepts the text to type and `TypeOptions`. If no delay is specified, it uses `Input.insertText` for better performance.

```typescript
await locator.type(text: string, options?: TypeOptions): Promise<void>
```

--------------------------------

### Update Execute Method Options (TypeScript)

Source: https://docs.stagehand.dev/v3/migrations/v2

Compares the execute() method in Stagehand v2 and v3. v3 simplifies the method by removing options like 'autoScreenshot', 'waitBetweenActions', and 'context', while introducing new options such as 'page' and 'highlightCursor'.

```typescript
const result = await agent.execute({
  instruction: "Search for products",
  maxSteps: 20,
  autoScreenshot: true,
  waitBetweenActions: 1000,
  context: "Focus on electronics category"
});
```

```typescript
const result = await agent.execute({
  instruction: "Search for products",
  maxSteps: 20,
  page: page,  // NEW: specify which page to operate on
  highlightCursor: true  // NEW: visual cursor for debugging
});
```

--------------------------------

### Basic Navigation with Stagehand

Source: https://docs.stagehand.dev/v3/references/page

Demonstrates initializing Stagehand, navigating to a URL, retrieving page information (URL and title), and performing basic navigation actions like going back, forward, and reloading.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

// Initialize with Browserbase (API key and project ID from environment variables)
// Set BROWSERBASE_API_KEY and BROWSERBASE_PROJECT_ID in your environment
const stagehand = new Stagehand({ env: "BROWSERBASE" });
await stagehand.init();
const page = stagehand.context.pages()[0];

// Navigate to a URL
await page.goto("https://example.com");

// Get current URL and title
console.log("URL:", page.url());
console.log("Title:", await page.title());

// Navigate back and forward
await page.goBack();
await page.goForward();

// Reload the page
await page.reload();
```

--------------------------------

### Session Pooling with Stagehand

Source: https://docs.stagehand.dev/best-practices/cost-optimization

Provides a `SessionManager` class to reuse browser sessions across multiple tasks. This improves efficiency and reduces the overhead of initializing new sessions for each task.

```typescript
class SessionManager {
  private sessions = new Map<string, Stagehand>();
  
  async getSession(taskType: string): Promise<Stagehand> {
    if (this.sessions.has(taskType)) {
      return this.sessions.get(taskType)!;
    }
    
    const stagehand = new Stagehand({ env: "BROWSERBASE" });
    await stagehand.init();
    this.sessions.set(taskType, stagehand);
    return stagehand;
  }
}


```

--------------------------------

### Enable Automatic Caching with Stagehand

Source: https://docs.stagehand.dev/best-practices/cost-optimization

Demonstrates how to enable automatic action caching by specifying a `cacheDir` when initializing Stagehand. This eliminates redundant LLM calls, reducing costs on subsequent runs.

```javascript
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  cacheDir: "action-cache", // Enable automatic caching
});

await stagehand.init();

// First run: uses LLM inference and caches
// Subsequent runs: reuses cached action (no LLM cost)
await stagehand.act("Click the sign in button");

```

--------------------------------

### Performance Tracking with Timed Actions - TypeScript

Source: https://docs.stagehand.dev/v3/best-practices/speed-optimization

Implements a PerformanceTracker class to measure the duration of Stagehand actions. It stores metric data and provides methods to calculate average execution times for specific prompts.

```typescript
class PerformanceTracker {
  private speedMetrics: Map<string, number[]> = new Map();

  async timedAct(page: Page, prompt: string): Promise<ActResult> {
    const start = Date.now();
    const result = await stagehand.act(prompt);
    const duration = Date.now() - start;
    
    if (!this.speedMetrics.has(prompt)) {
      this.speedMetrics.set(prompt, []);
    }
    this.speedMetrics.get(prompt)!.push(duration);
    
    console.log(`Action "${prompt}" took ${duration}ms`);
    return result;
  }

  getAverageTime(prompt: string): number {
    const times = this.speedMetrics.get(prompt) || [];
    return times.reduce((a, b) => a + b, 0) / times.length;
  }
}
```

--------------------------------

### Initialize Stagehand with Google Gemini Model

Source: https://docs.stagehand.dev/v3/configuration/models

Initializes the Stagehand SDK with the Google Gemini-2.5-flash model. It requires the `GOOGLE_GENERATIVE_AI_API_KEY` to be set in the environment. The `Stagehand` class is imported from '@browserbasehq/stagehand'.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "BROWSERBASE",
  model: "google/gemini-2.5-flash"
  // API key auto-loads from GOOGLE_GENERATIVE_AI_API_KEY - set in your .env
});

await stagehand.init();
```

--------------------------------

### Execute Computer Use Agent Task with OpenAI

Source: https://docs.stagehand.dev/v3/best-practices/computer-use

Configures and executes a Computer Use Agent using OpenAI's model. Similar to the Google integration, this sets up the agent with the model name, API key, and a system prompt. It then uses the `execute` method to perform a detailed instruction, with `maxSteps` to control the execution length and `highlightCursor` for visual feedback.

```typescript
await page.goto("https://www.google.com/");
const agent = stagehand.agent({
    cua: true,
    model: {
        modelName: "openai/computer-use-preview",
        apiKey: process.env.OPENAI_API_KEY
    },
    systemPrompt: "You are a helpful assistant...",
});

await agent.execute({
    instruction: "Go to Hacker News and find the most controversial post from today, then read the top 3 comments and summarize the debate.",
    maxSteps: 20,
    highlightCursor: true
})
```

--------------------------------

### Stagehand Act Method: Action Verbs

Source: https://docs.stagehand.dev/v3/best-practices/prompting-best-practices

Choose appropriate action verbs based on the element type for precise automation. Use 'click' for buttons/links, 'type' for text inputs, 'select' for dropdowns, 'check/uncheck' for checkboxes, and 'upload' for file inputs.

```typescript
// Good
await stagehand.act("click the submit button");
await stagehand.act("select 'Option 1' from dropdown");

// Bad
// await stagehand.act("click submit");
// await stagehand.act("choose option 1");
```

--------------------------------

### Stagehand Basic Interaction with Browserbase

Source: https://docs.stagehand.dev/v3/references/locator

Demonstrates initializing Stagehand with Browserbase, navigating to a page, and performing basic interactions like clicking buttons and filling input fields. It requires API key and project ID from environment variables.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

// Initialize with Browserbase (API key and project ID from environment variables)
// Set BROWSERBASE_API_KEY and BROWSERBASE_PROJECT_ID in your environment
const stagehand = new Stagehand({ env: "BROWSERBASE" });
await stagehand.init();
const page = stagehand.context.pages()[0];

await page.goto("https://example.com");

// Click a button
const submitButton = page.locator("button[type=submit]");
await submitButton.click();

// Fill an input
const emailInput = page.locator("input[name=email]");
await emailInput.fill("user@example.com");

// Type with delay
const searchBox = page.locator("input[type=search]");
await searchBox.type("stagehand", { delay: 100 });

await stagehand.close();
```

--------------------------------

### Install Browserbase NPM Package for Local STDIO

Source: https://docs.stagehand.dev/v3/integrations/mcp/setup

This JSON configuration snippet shows how to integrate the Browserbase MCP server using the NPM package for local STDIO communication. It includes the command to run, arguments, and necessary environment variables for authentication.

```json
{
  "mcpServers": {
    "browserbase": {
      "command": "npx",
      "args": ["@browserbasehq/mcp-server-browserbase"],
      "env": {
        "BROWSERBASE_API_KEY": "your_api_key",
        "BROWSERBASE_PROJECT_ID": "your_project_id",
        "GEMINI_API_KEY": "your_gemini_api_key"
      }
    }
  }
}
```

--------------------------------

### Example Usage of actWithCache (TypeScript, Python)

Source: https://docs.stagehand.dev/v2/best-practices/caching

Demonstrates how to use the `actWithCache` function with a simple prompt and key. This example shows the basic invocation to perform a cached action or trigger self-healing if necessary. It assumes the `page` object and the `actWithCache` function are available in the scope.

```typescript
const prompt = "Click the quickstart link";
const key = prompt; // Simple cache key
// Attempt cached action or self-heal
await actWithCache(page, key, prompt);
```

```python
prompt = "Click the quickstart link"
key = prompt  # Simple cache key
# Attempt cached action or self-heal
await act_with_cache(page, key, prompt)
```

--------------------------------

### Stagehand project vercel.json configuration

Source: https://docs.stagehand.dev/v3/best-practices/deployments

The `vercel.json` file configures Vercel deployment settings. This example sets a maximum duration of 60 seconds for the `api/run.ts` function, allowing for longer-running operations.

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "functions": {
    "api/run.ts": {
      "maxDuration": 60
    }
  }
}
```

--------------------------------

### Session Pooling with Stagehand - TypeScript

Source: https://docs.stagehand.dev/v3/best-practices/cost-optimization

Manages a pool of Stagehand sessions, allowing reuse of browser sessions across multiple tasks of the same type. The `SessionManager` class maintains a map of task types to `Stagehand` instances, creating new sessions only when a task type is encountered for the first time. This optimizes browser infrastructure costs by minimizing session creation overhead.

```typescript
class SessionManager {
  private sessions = new Map<string, Stagehand>();
  
  async getSession(taskType: string): Promise<Stagehand> {
    if (this.sessions.has(taskType)) {
      return this.sessions.get(taskType)!;
    }
    
    const stagehand = new Stagehand({ env: "BROWSERBASE" });
    await stagehand.init();
    this.sessions.set(taskType, stagehand);
    return stagehand;
  }
}
```

--------------------------------

### Initialize Stagehand Agent with Google Computer Use Model (TypeScript)

Source: https://docs.stagehand.dev/v3/best-practices/computer-use

Initializes a Stagehand agent using a Google computer use model. Requires the GOOGLE_GENERATIVE_AI_API_KEY environment variable to be set.

```typescript
const agent = stagehand.agent({
    cua: true,
    model: "google/gemini-2.5-computer-use-preview-10-2025",
    // GOOGLE_GENERATIVE_AI_API_KEY is auto-loaded - set in your .env
});
```

--------------------------------

### Observe Method: Python Element Check

Source: https://docs.stagehand.dev/v2/best-practices/prompting-best-practices

Illustrates using the `observe` method in Python to discover actionable elements, such as buttons, prior to executing actions with `act`. This practice ensures elements exist, thus avoiding potential runtime errors.

```python
# Check for elements first
  login_buttons = await page.observe("Find the login button")

  if len(login_buttons) > 0:
      await page.act(login_buttons[0])
  else:
      print("No login button found")
```

--------------------------------

### Stagehand Extract Method: URL Extraction

Source: https://docs.stagehand.dev/v3/best-practices/prompting-best-practices

Specify URL types using `z.string().url()` within your schema to enable Stagehand to correctly extract URLs. This applies to both arrays of URLs and single URL extraction.

```typescript
// Good - Tells Stagehand to extract URLs
const links = await stagehand.extract(
  "Extract navigation links",
  z.array(z.object({
    text: z.string(),
    url: z.string().url() // Required for URL extraction
  }))
);

// Single URL extraction
const contactUrl = await stagehand.extract(
  "extract the contact page URL",
  z.string().url()
);
```

--------------------------------

### Stagehand History API: v2 vs v3

Source: https://docs.stagehand.dev/v3/migrations/v2

Compares the History API initialization between Stagehand v2 and v3. In v3, the History API is asynchronous and returns a promise.

```typescript
const history = stagehand.history;
```

```typescript
const history = await stagehand.history;
```

--------------------------------

### Initialize Stagehand with OpenAI LLM (TypeScript, Python)

Source: https://docs.stagehand.dev/v2/configuration/models

Initializes the Stagehand client for OpenAI's GPT model. Requires an API key from the OPENAI_API_KEY environment variable. This example shows setup in both TypeScript and Python.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  modelName: "openai/gpt-4.1",
  modelClientOptions: {
    apiKey: process.env.OPENAI_API_KEY,
  },
});
```

```python
import os
from stagehand import Stagehand

stagehand = Stagehand(
    model_name="openai/gpt-4.1",
    model_api_key=os.getenv("OPENAI_API_KEY")
)
```

--------------------------------

### Initialize Stagehand with Mistral Codestral Model

Source: https://docs.stagehand.dev/v3/configuration/models

Initializes the Stagehand SDK with the Mistral Codestral-2508 model. It requires the `MISTRAL_API_KEY` to be set in the environment. The `Stagehand` class is imported from '@browserbasehq/stagehand'.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "BROWSERBASE",
  model: "mistral/codestral-2508"
  // API key auto-loads from MISTRAL_API_KEY - set in your .env
});

await stagehand.init();
```

--------------------------------

### Execute a Computer Use Agent Task with Google Model

Source: https://docs.stagehand.dev/best-practices/computer-use

Directs a Computer Use Agent to perform a complex instruction using a specified Google model. It configures the agent with the model details, API key (loaded from environment), and a system prompt. The `execute` method takes the user's instruction, maximum steps allowed, and optional highlighting.

```typescript
await page.goto("https://www.google.com/");
const agent = stagehand.agent({
    cua: true,
    model: {
        modelName: "google/gemini-2.5-computer-use-preview-10-2025",
        apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY
    },
    systemPrompt: "You are a helpful assistant...",
});

await agent.execute({
    instruction: "Go to Hacker News and find the most controversial post from today, then read the top 3 comments and summarize the debate.",
    maxSteps: 20,
    highlightCursor: true
})

```

--------------------------------

### Intelligent Model Switching with Stagehand

Source: https://docs.stagehand.dev/best-practices/cost-optimization

Implements a strategy to automatically fall back to cheaper LLM models for simpler tasks. It iterates through a list of models from least to most expensive, attempting inference and falling back on errors.

```typescript
// Use models from least to most expensive based on task complexity
// See stagehand.dev/evals for performance comparisons
async function smartAct(prompt: string) {
  const models = ["google/gemini-2.5-flash", "openai/gpt-4o"];

  for (const model of models) {
    try {
      const stagehand = new Stagehand({
        env: "LOCAL",
        model: model
      });
      await stagehand.init();
      const [action] = await stagehand.observe(prompt);
      await stagehand.act(action);
      await stagehand.close();
      return;
    } catch (error) {
      console.log(`Falling back to ${model}...`);
      await stagehand.close();
    }
  }
}


```

--------------------------------

### Initialize Stagehand with Browserbase (Basic)

Source: https://docs.stagehand.dev/configuration/browser

Basic setup for initializing Stagehand with the Browserbase environment using default settings. This establishes a connection to the cloud-managed browser infrastructure.

```javascript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "BROWSERBASE",
});

await stagehand.init();
```

--------------------------------

### Run Python Script

Source: https://docs.stagehand.dev/v3/integrations/crew-ai/configuration

Executes the Python script containing the CrewAI agent and task configuration. This command initiates the web automation process.

```bash
python your_crew_script.py
```

--------------------------------

### Configure Browserbase MCP Server with NPM Package (JSON)

Source: https://docs.stagehand.dev/v2/integrations/mcp/setup

This JSON configuration is for setting up the Browserbase MCP Server locally using its NPM package. It defines the command to execute the package and sets necessary environment variables for API keys and project IDs.

```json
{
  "mcpServers": {
    "browserbase": {
      "command": "npx",
      "args": ["@browserbasehq/mcp-server-browserbase"],
      "env": {
        "BROWSERBASE_API_KEY": "your_api_key",
        "BROWSERBASE_PROJECT_ID": "your_project_id",
        "GEMINI_API_KEY": "your_gemini_api_key"
      }
    }
  }
}
```

--------------------------------

### Test and Deploy to Vercel

Source: https://docs.stagehand.dev/v2/best-practices/deployments

Commands to test the Vercel deployment locally using `vercel dev` and to deploy the project to Vercel, including a production deployment command.

```bash
# ensure dependencies are installed
npm install

# start the local Vercel dev server
vercel dev --listen 5005

# Deploy commands
vercel
vercel --prod
```

--------------------------------

### Complete Example: Stagehand, Playwright, Observe, and Extract

Source: https://docs.stagehand.dev/v3/integrations/playwright

A comprehensive example demonstrating the full workflow: initializing Stagehand, connecting Playwright, navigating a page, observing elements, extracting data, and cleaning up resources.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";
import { chromium } from "playwright-core";
import { z } from "zod/v3";

async function main() {
  // Initialize Stagehand
  const stagehand = new Stagehand({
    env: "BROWSERBASE",
    model: "openai/gpt-5",
    verbose: 1,
  });

  await stagehand.init();
  console.log("Stagehand initialized");

  // Connect Playwright to Stagehand's browser
  const browser = await chromium.connectOverCDP({
    wsEndpoint: stagehand.connectURL(),
  });

  const pwContext = browser.contexts()[0];
  const pwPage = pwContext.pages()[0];

  // Navigate and interact
  await pwPage.goto("https://example.com");

  // Use Stagehand's AI methods
  const actions = await stagehand.observe("find the main heading", {
    page: pwPage,
  });

  console.log("Found actions:", actions);

  // Extract data
  const heading = await stagehand.extract(
    "extract the main heading text",
    z.object({ heading: z.string() }),
    { page: pwPage }
  );

  console.log("Heading:", heading);

  // Cleanup
  await stagehand.close();
}

main();
```

--------------------------------

### Create a New Browserbase Session (TypeScript, Python)

Source: https://docs.stagehand.dev/v2/configuration/browser

Uses the Browserbase SDK to programmatically create a new session. Requires API keys and project IDs, which are typically loaded from environment variables. This allows for direct management of session lifecycles outside of the standard Stagehand initialization flow.

```typescript
import { Browserbase } from "@browserbasehq/sdk";

const bb = new Browserbase({
  apiKey: process.env.BROWSERBASE_API_KEY!
});

const session = await bb.sessions.create({
  projectId: process.env.BROWSERBASE_PROJECT_ID!,
  // Add configuration options here
});
```

```python
from browserbase import Browserbase
import os

bb = Browserbase(api_key=os.environ["BROWSERBASE_API_KEY"])

session = bb.sessions.create(
    project_id=os.environ["BROWSERBASE_PROJECT_ID"],
    # Add configuration options here
)
```

--------------------------------

### Execute Search Instruction with Agent

Source: https://docs.stagehand.dev/v3/first-steps/ai-rules

Initializes an AI agent and executes a search instruction. The agent is configured with a specific model and execution model. The result of the search is then logged to the console. Dependencies include the 'stagehand' library.

```javascript
await page.goto("https://www.google.com");

  const agent = stagehand.agent({
    model: "google/gemini-2.0-flash",
    executionModel: "google/gemini-2.0-flash",
  });

  const result = await agent.execute({
    instruction: "Search for the stock price of NVDA",
    maxSteps: 20,
  });

  console.log(result.message);
```

--------------------------------

### Install @ai-sdk/google for bun

Source: https://docs.stagehand.dev/v3/configuration/models

Installs the Google provider for the Vercel AI SDK using bun. This is the first step to integrate Google AI models with Stagehand.

```bash
bun add @ai-sdk/google
```

--------------------------------

### Enable Caching with cacheDir - TypeScript

Source: https://docs.stagehand.dev/v3/best-practices/cost-optimization

Initializes Stagehand with automatic action caching enabled by specifying a `cacheDir`. Subsequent runs of the same action will reuse cached results, reducing LLM inference costs. This requires the `cacheDir` option during Stagehand initialization.

```typescript
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  cacheDir: "action-cache", // Enable automatic caching
});

await stagehand.init();

// First run: uses LLM inference and caches
// Subsequent runs: reuses cached action (no LLM cost)
await stagehand.act("Click the sign in button");
```

--------------------------------

### Await Navigation Completion with response.finished() in TypeScript

Source: https://docs.stagehand.dev/v3/references/response

This TypeScript code snippet illustrates how to wait for a navigation to complete using `response.finished()`. After initiating navigation with `page.goto()`, it calls `response.finished()` and checks if the returned value is an `Error`, logging the error message if the navigation failed. This ensures that all network activity related to the navigation has concluded.

```typescript
const response = await page.goto("https://example.com/slow");

if (response) {
  const finished = await response.finished();
  if (finished instanceof Error) {
    console.error("Navigation failed", finished.message);
  }
}
```

--------------------------------

### Initialize Stagehand Agent with Anthropic Computer Use Model (TypeScript)

Source: https://docs.stagehand.dev/v3/best-practices/computer-use

Initializes a Stagehand agent using an Anthropic computer use model. Requires the ANTHROPIC_API_KEY environment variable to be set.

```typescript
const agent = stagehand.agent({
    cua: true,
    model: "anthropic/claude-sonnet-4-20250514",
    // ANTHROPIC_API_KEY is auto-loaded - set in your .env
});
```

--------------------------------

### Multi-Page Interaction with Stagehand and Playwright

Source: https://docs.stagehand.dev/v3/integrations/playwright

Illustrates handling multiple Playwright pages concurrently with Stagehand. It shows how to create new pages and extract data from each page in parallel using `Promise.all()`.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";
import { chromium } from "playwright-core";
import { z } from "zod/v3";

// Initialize Stagehand
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  model: "openai/gpt-5",
});

await stagehand.init();

// Connect Playwright
const browser = await chromium.connectOverCDP({
  wsEndpoint: stagehand.connectURL(),
});

const pwContext = browser.contexts()[0];
const pwPage1 = pwContext.pages()[0];

// Create a second page
const pwPage2 = await pwContext.newPage();

// Navigate both pages
await pwPage1.goto("https://docs.stagehand.dev/first-steps/introduction");
await pwPage2.goto("https://docs.stagehand.dev/configuration/observability");

// Extract data from both pages concurrently
const [page1Data, page2Data] = await Promise.all([
  stagehand.extract(
    "extract the names of the four stagehand primitives",
    z.array(z.string()),
    { page: pwPage1 }
  ),
  stagehand.extract(
    "extract the list of session dashboard features",
    z.array(z.string()),
    { page: pwPage2 }
  ),
]);

console.log("Page 1 primitives:", page1Data);
console.log("Page 2 features:", page2Data);
```

--------------------------------

### Implement Smart Caching in TypeScript and Python

Source: https://docs.stagehand.dev/v2/best-practices/cost-optimization

Cache successful actions to avoid repeated LLM calls and reduce costs. This snippet demonstrates how to cache and retrieve actions using `setCache` and `getCache` functions in both TypeScript and Python.

```TypeScript
// Cache successful actions
const [action] = await page.observe("Click the sign in button");
await setCache("sign_in_button", action);

// Reuse cached action (no LLM cost)
const cachedAction = await getCache("sign_in_button");
if (cachedAction) {
  await page.act(cachedAction);
} else {
  await page.act(action);
}
```

```Python
# Cache successful actions
actions = await page.observe("Click the sign in button")
action = actions[0]
await set_cache("sign_in_button", action)

# Reuse cached action (no LLM cost)
cached_action = await get_cache("sign_in_button")
if cached_action:
    await page.act(cached_action)
else:
    await page.act(action)
```

--------------------------------

### Extract Page Text (TypeScript)

Source: https://docs.stagehand.dev/v2/basics/extract

Shows how to call the `extract` function without any parameters in TypeScript to retrieve the entire page's text content as a string.

```typescript
const pageText = await page.extract();
```

--------------------------------

### Stagehand Initialization Result Example

Source: https://docs.stagehand.dev/v3/configuration/browser

Shows the structure of the object returned after successfully calling `stagehand.init()`. This object contains URLs for debugging and session replay, as well as the unique session ID.

```json
{
  "debugUrl": "https://www.browserbase.com/devtools/inspector.html?wss=connect.browserbase.com/debug/f8a21b4a-6fa1-4ab9-9007-fbfe61dc14f0/devtools/page/5474B0E0510C5B6E629BEB06E799CD70?debug=true",
  "sessionUrl": "https://www.browserbase.com/sessions/f8a21b4a-6fa1-4ab9-9007-fbfe61dc14f0",
  "sessionId": "f8a21b4a-6fa1-4ab9-9007-fbfe61dc14f0"
}
```

--------------------------------

### URL Type Specification: TypeScript

Source: https://docs.stagehand.dev/v2/best-practices/prompting-best-practices

Explains how to specify URL types in TypeScript schemas using `.url()` to enable Stagehand's URL extraction functionality. It provides an example of a correct schema structure for extracting link text and URLs.

```typescript
// Good - Tells Stagehand to extract URLs
  const links = await page.extract({
    instruction: "Extract navigation links",
    schema: z.object({
      links: z.array(z.object({
        text: z.string(),
        url: z.string().url() // Required for URL extraction
      }))
    })
  });
```

--------------------------------

### Prompt-only Extraction (TypeScript)

Source: https://docs.stagehand.dev/v2/basics/extract

Illustrates using the `extract` function with only a natural language prompt in TypeScript, resulting in a simple string output.

```typescript
const result = await page.extract("extract the name of the repository");
```

--------------------------------

### Connect to an Existing Browserbase Session (TypeScript, Python)

Source: https://docs.stagehand.dev/v2/configuration/browser

Initializes Stagehand to connect to a pre-existing Browserbase session using its unique session ID. This is useful for resuming or attaching to a session that was created elsewhere or in a previous run. The `env` parameter should be set to 'BROWSERBASE'.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "BROWSERBASE",
  browserbaseSessionID: "existing-session-uuid-here",
});

await stagehand.init();
console.log("Resumed Session ID:", stagehand.sessionId);
```

```python
from stagehand import Stagehand
import os

stagehand = Stagehand(
    env="BROWSERBASE",
    browserbase_session_id="existing-session-uuid-here",
)

await stagehand.init()
print(f"Resumed Session ID: {stagehand.session_id}")
```

--------------------------------

### Configure Browserbase and LLM API Keys

Source: https://docs.stagehand.dev/v3/integrations/crew-ai/configuration

Sets up environment variables for API keys needed by Browserbase and the Language Model (LLM). This includes Browserbase API Key, Project ID, and an LLM provider's API key (e.g., OpenAI or Anthropic).

```bash
BROWSERBASE_API_KEY="your-browserbase-api-key"
BROWSERBASE_PROJECT_ID="your-browserbase-project-id"
OPENAI_API_KEY="your-openai-api-key"
ANTHROPIC_API_KEY="your-anthropic-api-key"
```

--------------------------------

### Install Vercel CLI (Bash)

Source: https://docs.stagehand.dev/v3/integrations/vercel/configuration

This command installs the Vercel CLI globally, which is required for deploying the application. It can be executed using npm, pnpm, or yarn.

```bash
npm add -g vercel

```

```bash
pnpm add -g vercel

```

```bash
yarn add -g vercel

```

--------------------------------

### Initialize Stagehand with Anthropic LLM (TypeScript, Python)

Source: https://docs.stagehand.dev/v2/configuration/models

Initializes the Stagehand client for Anthropic's Claude model. Requires an API key from the ANTHROPIC_API_KEY environment variable. This example provides code for both TypeScript and Python.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  modelName: "anthropic/claude-3-7-sonnet-latest",
  modelClientOptions: {
    apiKey: process.env.ANTHROPIC_API_KEY,
  },
});
```

```python
import os
from stagehand import Stagehand

stagehand = Stagehand(
    model_name="anthropic/claude-3-7-sonnet-latest",
    model_api_key=os.getenv("ANTHROPIC_API_KEY")
)
```

--------------------------------

### Define CrewAI Agent with StagehandTool

Source: https://docs.stagehand.dev/v2/integrations/crew-ai/configuration

Creates a CrewAI agent with a specific role, goal, and backstory, and assigns the initialized StagehandTool to it. This agent is now equipped to perform web-based research.

```python
researcher = Agent(
    role="Web Researcher",
    goal="Find and summarize information from websites",
    backstory="I'm an expert at finding information online.",
    verbose=True,
    tools=[stagehand_tool],
)
```

--------------------------------

### Configure Local Browserbase MCP Server with SHTTP (JSON)

Source: https://docs.stagehand.dev/v2/integrations/mcp/setup

This JSON configuration connects to a locally running Browserbase MCP Server via SHTTP. It specifies the local URL and port where the server is hosted, along with the required environment variables for authentication and project identification.

```json
{
  "mcpServers": {
    "browserbase": {
      "url": "http://localhost:8931/mcp",
      "env": {
        "BROWSERBASE_API_KEY": "your_api_key",
        "BROWSERBASE_PROJECT_ID": "your_project_id",
        "GEMINI_API_KEY": "your_gemini_api_key"
      }
    }
  }
}
```

--------------------------------

### Configure Execution Model for Tools (TypeScript)

Source: https://docs.stagehand.dev/v3/migrations/v2

Demonstrates the new 'executionModel' option in Stagehand v3, allowing the use of a separate, potentially faster or cheaper model for tool execution distinct from the main reasoning model. This optimizes performance for specific tasks like 'act', 'extract', and 'observe'.

```typescript
const agent = stagehand.agent({
  model: "anthropic/claude-sonnet-4-5",  // Main reasoning model
  executionModel: "anthropic/claude-haiku-4-5"  // Faster model for tool execution (act, extract, observe)
});

// The agent will use claude-sonnet-4-5 for high-level reasoning
// but claude-haiku-4-5 for executing individual actions
const result = await agent.execute("Complete the checkout process");
```

--------------------------------

### Getting a Response Object

Source: https://docs.stagehand.dev/v3/references/response

Demonstrates how to get a Response object from a page navigation using page.goto(). It includes error handling for navigations that do not produce a network response. Dependencies: Stagehand's page object.

```typescript
const response = await page.goto("https://example.com", {
  waitUntil: "networkidle",
});

if (!response) {
  throw new Error("Navigation did not produce a network response");
}

console.log("Status", response.status(), response.statusText());
const body = await response.text();
```

--------------------------------

### LocalBrowserLaunchOptions for Local Browser Configuration

Source: https://docs.stagehand.dev/v3/references/stagehand

Specifies the configuration parameters for launching a local Chrome/Chromium browser. Includes options for headless mode, executable path, arguments, user data directory, viewport, DevTools, proxy, and HTTPS error handling.

```typescript
interface LocalBrowserLaunchOptions {
  headless?: boolean;
  executablePath?: string;
  args?: string[];
  userDataDir?: string;
  viewport?: { width: number; height: number };
  devtools?: boolean;
  proxy?: {
    server: string;
    bypass?: string;
    username?: string;
    password?: string;
  };
  ignoreHTTPSErrors?: boolean;
  cdpUrl?: string;
}
```

--------------------------------

### Initialize Stagehand Agent with OpenAI Computer Use Model (TypeScript)

Source: https://docs.stagehand.dev/v3/best-practices/computer-use

Initializes a Stagehand agent using an OpenAI computer use model. Requires the OPENAI_API_KEY environment variable to be set.

```typescript
const agent = stagehand.agent({
    cua: true,
    model: "openai/computer-use-preview",
    // OPENAI_API_KEY is auto-loaded - set in your .env
});
```

--------------------------------

### Navigate Back in History with goBack()

Source: https://docs.stagehand.dev/v3/references/page

Navigates the browser back in its history. Similar to goto and reload, it accepts options for completion criteria and timeout. Returns a Response object or null.

```typescript
await page.goBack(options?: NavigationOptions): Promise<Response | null>
```

--------------------------------

### Install @ai-sdk/google for pnpm

Source: https://docs.stagehand.dev/v3/configuration/models

Installs the Google provider for the Vercel AI SDK using pnpm. This is the first step to integrate Google AI models with Stagehand.

```bash
pnpm add @ai-sdk/google
```

--------------------------------

### Link local project to Vercel and add environment variables

Source: https://docs.stagehand.dev/v3/best-practices/deployments

Commands to authenticate with Vercel, link the current project directory to a Vercel project, and add necessary environment variables (API keys, project IDs) for the Stagehand deployment.

```bash
# authenticate if needed
vercel login

# link the current directory to a Vercel project (interactive)
vercel link

# Add environment variables
vercel env add BROWSERBASE_API_KEY
vercel env add BROWSERBASE_PROJECT_ID
# (and your model key if needed)
vercel env add GOOGLE_API_KEY
```

--------------------------------

### URL Type Specification: Python

Source: https://docs.stagehand.dev/v2/best-practices/prompting-best-practices

Details how to specify URL types in Python schemas using `HttpUrl` from Pydantic to ensure Stagehand extracts URLs correctly. It includes an example of a Pydantic model structure for capturing link text and URLs.

```python
from pydantic import BaseModel, HttpUrl
  from typing import List

  # Good - Tells Stagehand to extract URLs
  class Link(BaseModel):
      text: str
      url: HttpUrl  # Required for URL extraction

  class Links(BaseModel):
      links: List[Link]

  links = await page.extract(
    "Extract navigation links",
    schema=Links
  )
```

--------------------------------

### Install @ai-sdk/amazon-bedrock for pnpm

Source: https://docs.stagehand.dev/v3/configuration/models

Installs the Amazon Bedrock provider for the Vercel AI SDK using pnpm. This is the first step to integrate Amazon Bedrock models with Stagehand.

```bash
pnpm add @ai-sdk/amazon-bedrock
```

--------------------------------

### Stagehand Extract Method: Schema Definition

Source: https://docs.stagehand.dev/v3/best-practices/prompting-best-practices

Use the `extract()` method to retrieve structured data from web pages by defining a clear schema using Zod. Descriptive field names, correct types, and detailed descriptions are crucial for accurate extraction.

```typescript
// Good - Descriptive names, correct types, and helpful descriptions
const productData = await stagehand.extract(
  "Extract product information",
  z.object({
    productTitle: z.string().describe("The main product name displayed on the page"),
    priceInDollars: z.number().describe("Current selling price as a number, without currency symbol"),
    isInStock: z.boolean().describe("Whether the product is available for purchase")
  })
);

// Bad - Generic names, wrong types, no descriptions
// const data = await stagehand.extract(
//   "Get product details",
//   z.object({
//     name: z.string(), // Too generic, no context
//     price: z.string(), // Should be number
//     stock: z.string() // Should be boolean, no context
//   })
// );
```

--------------------------------

### Install Vercel CLI using various package managers

Source: https://docs.stagehand.dev/v3/best-practices/deployments

Provides commands to install the Vercel Command Line Interface (CLI) globally using pnpm, yarn, npm, and bun. This is the first step to deploying on Vercel.

```bash
pnpm i -g vercel
```

```bash
yarn global add vercel
```

```bash
npm i -g vercel
```

```bash
bun add -g vercel
```

--------------------------------

### Navigate Forward in History with goForward()

Source: https://docs.stagehand.dev/v3/references/page

Navigates the browser forward in its history. It supports configuring navigation completion and timeout. Returns a Response object or null.

```typescript
await page.goForward(options?: NavigationOptions): Promise<Response | null>
```

--------------------------------

### Extract Apartment Listings with Context (TypeScript)

Source: https://docs.stagehand.dev/v2/basics/extract

Extracts apartment listings with address, price, and square footage using Zod schema for structured data extraction in TypeScript. This method leverages detailed schema definitions to guide the LLM.

```typescript
import { z } from 'zod/v3';

const apartments = await page.extract({
 instruction:
 "Extract ALL the apartment listings and their details, including address, price, and square feet.",
 schema: z.object({
 list_of_apartments: z.array(
 z.object({
 address: z.string().describe("the address of the apartment"),
 price: z.string().describe("the price of the apartment"),
 square_feet: z.string().describe("the square footage of the apartment"),
 }),
 ),
 })
})

```

--------------------------------

### Browserbase Session Create

Source: https://docs.stagehand.dev/v2/integrations/mcp/tools

Creates or reuses a cloud browser session using Browserbase with a fully initialized Stagehand instance. An optional session ID can be provided.

```APIDOC
## browserbase_session_create

### Description
Create or reuse a cloud browser session using Browserbase with fully initialized Stagehand.

### Method
POST

### Endpoint
/browserbase_session_create

### Parameters
#### Request Body
- **sessionId** (string) - Optional - Session ID to use/reuse. If not provided, creates a new session.

### Request Example
```json
{
  "sessionId": "my-unique-session-id"
}
```

### Response
#### Success Response (200)
- **status** (string) - Indicates the status of session creation/reuse.
- **sessionId** (string) - The ID of the created or reused session.

#### Response Example
```json
{
  "status": "session_created",
  "sessionId": "my-unique-session-id"
}
```
```

--------------------------------

### Initialize Stagehand with Browserbase Configuration

Source: https://docs.stagehand.dev/best-practices/computer-use

Initializes the Stagehand agent with specific environment settings for Browserbase, including model selection and browser viewport dimensions. Ensure your BROWSERBASE_PROJECT_ID is set in your environment variables. This setup is crucial for agents that rely on screen coordinates.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
	env: "BROWSERBASE",
    model: "google/gemini-2.5-flash",
  
    browserbaseSessionCreateParams: {
      projectId: process.env.BROWSERBASE_PROJECT_ID!,
      browserSettings: {
		blockAds: true,
        viewport: {
          width: 1288,
          height: 711,
        },
      },
  	},
});

await stagehand.init();

```

--------------------------------

### Stagehand API endpoint for Vercel (TypeScript)

Source: https://docs.stagehand.dev/v3/best-practices/deployments

An example of a Vercel serverless function (`api/run.ts`) that initializes and uses the Stagehand SDK to navigate a webpage, perform an action, and extract data. It handles environment variables for API keys and project IDs, and includes error handling.

```typescript
// api/run.ts
import type { VercelRequest, VercelResponse } from "@vercel/node";
import { Stagehand } from "@browserbasehq/stagehand";
import { z } from "zod/v3";

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  try {
    const stagehand = new Stagehand({
      env: "BROWSERBASE",
      apiKey: process.env.BROWSERBASE_API_KEY!,
      projectId: process.env.BROWSERBASE_PROJECT_ID!,
      disablePino: true,
      model: {
        modelName: "google/gemini-2.5-flash",
        apiKey: process.env.GOOGLE_API_KEY!,
      },
      // optional session params
      browserbaseSessionCreateParams: {
        projectId: process.env.BROWSERBASE_PROJECT_ID!,
        region: "us-west-2",
        browserSettings: {
          blockAds: true,
        },
      },
    });

    await stagehand.init();
    const page = stagehand.context.pages()[0];

    await page.goto("https://www.stagehand.dev/");
    await stagehand.act("click the evals button");

    const fastestModel = await stagehand.extract("extract the fastest model", z.string());

    await stagehand.close();

    res.status(200).json({ ok: true, data: fastestModel });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    res.status(500).json({ ok: false, error: msg });
  }
}
```

--------------------------------

### Stagehand Parallel Data Extraction (TypeScript)

Source: https://docs.stagehand.dev/v3/references/context

This example demonstrates performing parallel data extraction from multiple pages using Stagehand. It sets up pages for different sites and uses Promise.all with the `extract` method to fetch structured data concurrently, based on a Zod schema.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";
import { z } from "zod/v3";

const stagehand = new Stagehand({ env: "LOCAL" });
await stagehand.init();
const context = stagehand.context;

// Create pages for different sites
const page1 = await context.newPage("https://site1.com");
const page2 = await context.newPage("https://site2.com");
const page3 = await context.newPage("https://site3.com");

const schema = z.object({
  title: z.string(),
  description: z.string()
});

// Extract data from all pages in parallel
const results = await Promise.all([
  stagehand.extract("get page info", schema, { page: page1 }),
  stagehand.extract("get page info", schema, { page: page2 }),
  stagehand.extract("get page info", schema, { page: page3 })
]);

console.log("Extracted data:", results);

await stagehand.close();
```

--------------------------------

### Combine Multiple MCP Integrations in Agent (TypeScript)

Source: https://docs.stagehand.dev/v2/best-practices/mcp-integrations

This snippet illustrates how to configure a Stagehand agent with multiple MCP integrations simultaneously. It demonstrates combining a direct URL for a search service with a pre-established database client connection, enabling the agent to leverage diverse external capabilities.

```typescript
const databaseClient = await connectToMCPServer(/* database config */);

const agent = stagehand.agent({
  integrations: [
    `https://search-service.example.com/mcp?apiKey=${process.env.SEARCH_API_KEY}`,
    databaseClient
  ],
  instructions: `You have access to external tools for search and data storage. Use these tools strategically to complete tasks efficiently.`
});
```

--------------------------------

### Troubleshooting: Improve accuracy with specific instructions

Source: https://docs.stagehand.dev/v3/basics/observe

This snippet illustrates how providing more context and specific details in the observation instruction significantly improves the accuracy of element detection compared to a generic instruction.

```typescript
// More specific instructions improve accuracy
// Instead of:
await stagehand.observe("find the button");

// Use context:
await stagehand.observe("find the red 'Delete' button in the user settings panel");
```

--------------------------------

### multi_browserbase_stagehand_navigate_session

Source: https://docs.stagehand.dev/v2/integrations/mcp/tools

Navigate to a URL in a specific browser session. Requires a session ID and the target URL.

```APIDOC
## multi_browserbase_stagehand_navigate_session

### Description
Navigate to a URL in a specific browser session.

### Method
POST

### Endpoint
/websites/stagehand_dev/multi_browserbase_stagehand_navigate_session

### Parameters
#### Path Parameters
- **sessionId** (string) - Required - The session ID to use
- **url** (string) - Required - The URL to navigate to

### Request Body
```json
{
  "sessionId": "string",
  "url": "string"
}
```

### Response
#### Success Response (200)
- **status** (string) - Indicates success or failure of the operation.

#### Response Example
```json
{
  "status": "success"
}
```
```

--------------------------------

### Schema Best Practices: TypeScript

Source: https://docs.stagehand.dev/v2/best-practices/prompting-best-practices

Demonstrates using descriptive field names, correct types (string, number, boolean), and detailed descriptions within a TypeScript schema for accurate data extraction with Stagehand. It contrasts good practices with common mistakes like generic names and incorrect types.

```typescript
// Good - Descriptive names, correct types, and helpful descriptions
  const productData = await page.extract({
    instruction: "Extract product information",
    schema: z.object({
      productTitle: z.string().describe("The main product name displayed on the page"),
      priceInDollars: z.number().describe("Current selling price as a number, without currency symbol"),
      isInStock: z.boolean().describe("Whether the product is available for purchase")
    })
  });

  // Bad - Generic names, wrong types, no descriptions
  const data = await page.extract({
    instruction: "Get product details", 
    schema: z.object({
      name: z.string(), // Too generic, no context
      price: z.string(), // Should be number
      stock: z.string() // Should be boolean, no context
    })
  });
```

--------------------------------

### Configure Context7 MCP Server for Stagehand

Source: https://docs.stagehand.dev/v2/first-steps/ai-rules

This JSON configuration sets up the Context7 MCP server, which provides semantic search across documentation and codebase context. It requires Node.js and the '@upstash/context7-mcp' package to be installed.

```json
{
  "mcpServers": {
    "context7": {
      "command": "npx",
      "args": ["-y", "@upstash/context7-mcp"]
    }
  }
}
```

--------------------------------

### Initialize Stagehand with Google Gemini

Source: https://docs.stagehand.dev/configuration/models

This snippet demonstrates how to initialize Stagehand with Google Gemini, recommended for its speed and cost-effectiveness. The API key is automatically loaded from the environment variable `GOOGLE_GENERATIVE_AI_API_KEY`.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "BROWSERBASE",
  model: "google/gemini-2.5-flash"
  // API key auto-loads from GOOGLE_GENERATIVE_AI_API_KEY - set in your .env
});

await stagehand.init();

```

--------------------------------

### More Flexible Schema Definition (Python)

Source: https://docs.stagehand.dev/v2/basics/extract

Defines a schema with optional fields and flexible types to handle potential variations in data, reducing schema validation errors and type mismatches. Uses `Optional` and type hints for more robust data handling.

```python
class FlexibleProduct(BaseModel):
    price: str = Field(description="price including currency symbol, e.g., '$19.99'")
    availability: Optional[str] = Field(default=None, description="stock status if available")
    rating: Optional[float] = None
```

--------------------------------

### Stagehand Initialization and Basic Usage

Source: https://docs.stagehand.dev/v3/references/act

Demonstrates how to initialize the Stagehand API and perform basic actions on a web page.

```APIDOC
## Stagehand Initialization and Basic Usage

### Description
This section shows how to initialize the Stagehand client, typically using environment variables for authentication, and then perform a simple action like clicking a button.

### Method
Not Applicable (Code Example)

### Endpoint
Not Applicable (Code Example)

### Parameters
Not Applicable (Code Example)

### Request Example
Not Applicable (Code Example)

### Response
Not Applicable (Code Example)

### Code Example
```typescript
import { Stagehand } from "@browserbasehq/stagehand";

// Initialize with Browserbase (API key and project ID from environment variables)
// Set BROWSERBASE_API_KEY and BROWSERBASE_PROJECT_ID in your environment
const stagehand = new Stagehand({ env: "BROWSERBASE" });
await stagehand.init();
const page = stagehand.context.pages()[0];

await page.goto("https://example.com");

// Simple action
await stagehand.act("click the login button");
```
```

--------------------------------

### Integrate StagehandEmbed Component in Next.js Page

Source: https://docs.stagehand.dev/integrations/vercel/configuration

Demonstrates how to import and use the `StagehandEmbed` client component within the main page (`app/page.tsx`) of a Next.js application. This allows the Stagehand functionality to be rendered on the home page.

```typescript
import { StagehandEmbed } from "@/app/components/stagehandEmbed";

export default function Home() {
	return (
		<main>
			<StagehandEmbed />
		</main>
	)
}

```

--------------------------------

### Browserbase Stagehand Navigate

Source: https://docs.stagehand.dev/v3/integrations/mcp/tools

Navigates the browser to a specified URL. This is a core tool for initiating page loads in browser automation workflows.

```APIDOC
## browserbase_stagehand_navigate

### Description
Navigate to any URL in the browser.

### Method
POST

### Endpoint
/browserbase_stagehand_navigate

### Parameters
#### Request Body
- **url** (string) - Required - The URL to navigate to

### Request Example
```json
{
  "url": "https://example.com"
}
```

### Response
#### Success Response (200)
No specific response fields documented, implies success status.

#### Response Example
```json
{
  "status": "success"
}
```
```

--------------------------------

### Stagehand Browser Automation Primitives (TypeScript, Python)

Source: https://docs.stagehand.dev/v2/first-steps/introduction

Demonstrates the core Stagehand functionalities: Act for natural language actions, Extract for structured data retrieval, Observe for discovering page actions, and Agent for autonomous workflow automation. Supports both TypeScript and Python, leveraging AI for flexible control.

```typescript
import { z } from "zod";
import stagehand from "@stagehand/browser";

// Act - Execute natural language actions
await page.act("click the login button");

// Extract - Pull structured data
const { price } = await page.extract({
  schema: z.object({ price: z.number() })
});

// Observe - Discover available actions
const actions = await page.observe("find submit buttons");

// Agent - Automate entire workflows
const agent = stagehand.agent({
    provider: "anthropic",
    model: "claude-sonnet-4-20250514",
    options: {
      apiKey: process.env.ANTHROPIC_API_KEY,
    },
});
await agent.execute("apply for this job");

```

```python
import stagehand

# Act - Execute natural language actions
await page.act("click the login button")

# Extract - Pull structured data
result = await page.extract(
  schema={"price": float}
)

# Observe - Discover available actions
actions = await page.observe("find submit buttons")

# Agent - Automate entire workflows
await agent.execute("apply for this job")

```

--------------------------------

### Stagehand Basic Usage Example

Source: https://docs.stagehand.dev/v3/references/agent

Demonstrates the basic initialization and usage of Stagehand to navigate a webpage and execute a search task. It requires environment variables for API key and project ID. The output includes the result message, completion status, and actions taken.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

// Initialize with Browserbase (API key and project ID from environment variables)
// Set BROWSERBASE_API_KEY and BROWSERBASE_PROJECT_ID in your environment
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  model: "anthropic/claude-sonnet-4-20250514"
});
await stagehand.init();

const page = stagehand.context.pages()[0];
// Create agent with default configuration
const agent = stagehand.agent();

// Navigate to a page
await page.goto("https://www.google.com");

// Execute a task
const result = await agent.execute("Search for 'Stagehand automation' and click the first result");

console.log(result.message);
console.log(`Completed: ${result.completed}`);
console.log(`Actions taken: ${result.actions.length}`);

```

--------------------------------

### Browserbase Session Create

Source: https://docs.stagehand.dev/v3/integrations/mcp/tools

Creates or reuses a cloud browser session with Browserbase, including a fully initialized Stagehand instance. Allows for session persistence.

```APIDOC
## browserbase_session_create

### Description
Create or reuse a cloud browser session using Browserbase with fully initialized Stagehand.

### Method
POST

### Endpoint
/browserbase_session_create

### Parameters
#### Request Body
- **sessionId** (string) - Optional - A session ID to use or reuse. If not provided, a new session is created.

### Request Example
```json
{
  "sessionId": "my-unique-session-id"
}
```

### Response
#### Success Response (200)
- **sessionId** (string) - The ID of the created or reused session.

#### Response Example
```json
{
  "sessionId": "my-unique-session-id"
}
```
```

--------------------------------

### Execute Browser Task with Stagehand and OpenAI Computer Use Model (TypeScript)

Source: https://docs.stagehand.dev/v2/best-practices/build-agent

This TypeScript snippet demonstrates how to use Stagehand to control a browser and execute a task using OpenAI's 'computer-use-preview' model. It navigates to a GitHub repository and then uses the agent to extract specific information from the page. Dependencies include Stagehand and a browser automation setup.

```typescript
await page.goto("https://github.com/browserbase/stagehand");

// Create a Computer Use agent with just one line of code!
const agent = stagehand.agent({
	provider: "openai",
	model: "computer-use-preview"
});

// Use the agent to execute a task
const result = await agent.execute("Extract the top contributor's username");
console.log(result);
```

--------------------------------

### Configure Browserbase for Local STDIO

Source: https://docs.stagehand.dev/v3/integrations/mcp/setup

This JSON configuration is used when running the locally built Browserbase MCP server via STDIO. It specifies the command to execute, the path to the CLI script, and the required environment variables for authentication.

```json
{
  "mcpServers": {
    "browserbase": {
      "command": "node",
      "args": ["/path/to/mcp-server-browserbase/cli.js"],
      "env": {
        "BROWSERBASE_API_KEY": "your_api_key",
        "BROWSERBASE_PROJECT_ID": "your_project_id",
        "GEMINI_API_KEY": "your_gemini_api_key"
      }
    }
  }
}
```

--------------------------------

### Enable Basic Auto-Caching with Stagehand Agent

Source: https://docs.stagehand.dev/v3/best-practices/deterministic-agent

Initialize Stagehand with a `cacheDir` to enable automatic caching for agent workflows. The first run will use LLM inference, while subsequent runs will leverage the local cache for faster execution and zero token usage. Ensure the `cacheDir` is specified during Stagehand initialization.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

// Enable auto-caching
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  cacheDir: "agent-cache" // Automatic caching enabled
});

await stagehand.init();
const page = stagehand.context.pages()[0];

await page.goto("https://example.com");

const agent = stagehand.agent({
  cua: true,
  model: {
    modelName: "google/gemini-2.5-computer-use-preview-10-2025",
    apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY
  },
  systemPrompt: "You are a helpful assistant that can use a web browser.",
});

// First run: Uses LLM inference (~20-30 seconds, ~50,000 tokens)
// Subsequent runs: Uses cached actions (~2-3 seconds, 0 tokens)
const result = await agent.execute({
  instruction: "Find the login form, fill in username 'demo' and password 'test123', then click submit",
  maxSteps: 10
});

console.log("Completed:", result.success);
console.log("Actions taken:", result.actions.length);

await stagehand.close();
```

--------------------------------

### Schema-less Extraction (TypeScript, Python)

Source: https://docs.stagehand.dev/v2/references/extract

Shows how to perform extraction without a predefined schema. It covers extracting simple string values like the page title and extracting raw page content.

```typescript
// String only extraction
const title = await page.extract("get the page title");
// Returns: { extraction: "Page Title" }

// Raw page content
const content = await page.extract();
// Returns: { pageText: "Accessibility Tree: ..." }
```

```python
# String only extraction
title = await page.extract("get the page title")
# Returns: { "extraction": "Page Title" }

# Raw page content
content = await page.extract()
# Returns: { "pageText": "Accessibility Tree: ..." }
```

--------------------------------

### Initialize Stagehand with Cerebras Llama Model

Source: https://docs.stagehand.dev/v3/configuration/models

Initializes the Stagehand SDK with the Cerebras Llama-4-scout model. It requires the `CEREBRAS_API_KEY` to be set in the environment. The `Stagehand` class is imported from '@browserbasehq/stagehand'.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "BROWSERBASE",
  model: "cerebras/llama-4-scout"
  // API key auto-loads from CEREBRAS_API_KEY - set in your .env
});

await stagehand.init();
```

--------------------------------

### Add MCP Integrations by Passing URLs Directly in TypeScript

Source: https://docs.stagehand.dev/v3/best-practices/mcp-integrations

This code snippet demonstrates how to integrate MCP services by directly providing their URLs within the agent configuration. It uses environment variables for API keys and shows a practical example of an agent performing a web search and initiating a checkout process.

```typescript
const agent = stagehand.agent({
  provider: "openai",
  model: "computer-use-preview",
  integrations: [
    `https://mcp.exa.ai/mcp?exaApiKey=${process.env.EXA_API_KEY}`,
  ],
  systemPrompt: `You have access to web search through Exa. Use it to find current information before browsing.`,
  options: {
    apiKey: process.env.OPENAI_API_KEY,
  },
});

await agent.execute("Search for the best headphones of 2025 and go through checkout for the top recommendation");
```

--------------------------------

### Select First Matching Element

Source: https://docs.stagehand.dev/v3/references/locator

Returns a locator that targets the first element matching the selector. In most querySelector implementations, this is the default behavior, so it returns the same locator.

```typescript
locator.first(): Locator
```

--------------------------------

### Stagehand act() - Protecting Sensitive Data (TypeScript, Python)

Source: https://docs.stagehand.dev/v2/best-practices/prompting-best-practices

Demonstrates secure methods for handling sensitive data in Stagehand prompts using variables. This prevents secrets from being exposed in logs or prompts.

```typescript
// Good - Secure approach
await page.act({
  action: "enter %username% in the email field",
  variables: {
    username: "user@example.com"
  }
});

await page.act({
  action: "enter %password% in the password field", 
  variables: {
    password: process.env.USER_PASSWORD
  }
});

// Bad - Insecure approach
await page.act("type 'mySecretPassword123' into the password field");
```

```python
import os

# Good - Secure approach
await page.act(
  "enter %username% in the email field",
  variables={
    "username": "user@example.com"
  }
)

await page.act(
  "enter %password% in the password field",
  variables={
    "password": os.environ.get("USER_PASSWORD")
  }
)

# Bad - Insecure approach
await page.act("type 'mySecretPassword123' into the password field")
```

--------------------------------

### Create Next.js Project with npm, pnpm, or yarn

Source: https://docs.stagehand.dev/v3/integrations/vercel/configuration

Initializes a new Next.js project using your preferred package manager (npm, pnpm, or yarn). This command creates a new directory with a default Next.js application structure.

```bash
npm create next-app@latest stagehand-nextjs --yes
cd stagehand-nextjs
```

```bash
pnpm create next-app@latest stagehand-nextjs --yes
cd stagehand-nextjs
```

```bash
yarn create next-app@latest stagehand-nextjs --yes
cd stagehand-nextjs
```

--------------------------------

### Extract Simple String Content from Web Page (Python)

Source: https://docs.stagehand.dev/v2/first-steps/ai-rules

Demonstrates the basic usage of `page.extract()` to retrieve simple text content from a specified element on the web page. Requires a descriptive instruction for the extraction target.

```python
sign_in_button_text = await page.extract("extract the sign in button text")
```

--------------------------------

### Stagehand Multi-tool Workflow Example (Node.js)

Source: https://docs.stagehand.dev/best-practices/mcp-integrations

This example illustrates a Stagehand agent configured to use multiple tools, including web search and a database integration (Supabase). The system prompt encourages strategic use of these tools for comprehensive tasks like competitor analysis.

```javascript
const agent = stagehand.agent({
  integrations: [
    `https://mcp.exa.ai/mcp? કરશેApiKey=${process.env.EXA_API_KEY}`,
    supabaseClient
  ],
  systemPrompt: `Use all available tools strategically: search for current info, browse websites, and store important data.`
});

await agent.execute("Research competitor pricing, compare with our site, and store the analysis");

```

--------------------------------

### Execute Agent with Open Operator (TypeScript)

Source: https://docs.stagehand.dev/v2/best-practices/build-agent

Initiates an Open Operator agent to perform a task, such as extracting specific information from a webpage. It first navigates to a URL, then uses the agent to execute an instruction, logging the result. This requires the Stagehand library.

```typescript
await stagehand.page.goto("https://github.com/browserbase/stagehand");

  // Open Operator will use the default LLM from Stagehand config
  const operator = stagehand.agent();
  const { message, actions } = await operator.execute(
  	"Extract the top contributor's username"
  );

  console.log(message);
```

--------------------------------

### Combine Multiple MCP Integrations in TypeScript

Source: https://docs.stagehand.dev/v3/best-practices/mcp-integrations

This snippet illustrates how to configure an agent with multiple MCP integrations simultaneously. It shows a combination of a remote search service and a database client, enabling the agent to perform both search and data storage tasks as defined in its system prompt.

```typescript
const databaseClient = await connectToMCPServer(/* database config */);

const agent = stagehand.agent({
  integrations: [
    `https://search-service.example.com/mcp?apiKey=${process.env.SEARCH_API_KEY}`,
    databaseClient
  ],
  systemPrompt: `You have access to external tools for search and data storage. Use these tools strategically to complete tasks efficiently.`
});
```

--------------------------------

### Reload Current Page with reload()

Source: https://docs.stagehand.dev/v3/references/page

Reloads the current browser page. Options include configuring completion criteria, timeout, and whether to bypass the cache. Returns a Response object or null.

```typescript
await page.reload(options?: ReloadOptions): Promise<Response | null>
```

--------------------------------

### Initialize Stagehand with xAI

Source: https://docs.stagehand.dev/v3/configuration/models

This snippet demonstrates initializing the Stagehand SDK with an xAI model. It requires the XAI_API_KEY to be configured in the environment variables.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "BROWSERBASE",
  model: "xai/grok-4-fast-reasoning"
  // API key auto-loads from XAI_API_API_KEY - set in your .env
});

await stagehand.init();
```

--------------------------------

### Extract List of Apartments with Schema (Python)

Source: https://docs.stagehand.dev/v2/basics/extract

Shows how to extract a list of apartment listings using pydantic models in Python. The function returns a structured list of apartment objects.

```python
from pydantic import BaseModel

class Apartment(BaseModel):
    address: str
    price: str
    square_feet: str

class Apartments(BaseModel):
    list_of_apartments: list[Apartment]

apartments = await page.extract(
    "Extract ALL the apartment listings and their details as a list, including address, price, and square feet for each apartment",
    schema=Apartments
)

print("the apartment list is: ", apartments)
```

--------------------------------

### Initialize Stagehand for Local Browser Environment

Source: https://docs.stagehand.dev/v3/best-practices/computer-use

Initializes the Stagehand agent for local execution, allowing for the configuration of local browser launch options. This includes setting the browser to run in headless mode and defining the viewport dimensions, which are essential for Computer Use Agents that interact with the browser based on screen coordinates.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "LOCAL",
  localBrowserLaunchOptions: {
    headless: false,
    viewport: {
      width: 1288,
      height: 711,
    },
  }
});

await stagehand.init();
```

--------------------------------

### Optimize Browser Sessions with Stagehand

Source: https://docs.stagehand.dev/best-practices/cost-optimization

Shows how to configure browser sessions for cost optimization by setting appropriate timeouts and enabling session keep-alive. This reduces infrastructure costs by managing session lifecycles effectively.

```javascript
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  browserbaseSessionCreateParams: {
    timeout: 1800, // 30 minutes instead of default 1 hour
    keepAlive: true, // Keep session alive between tasks
  }
});

```

--------------------------------

### Stagehand Manual Multitab Management and Extraction

Source: https://docs.stagehand.dev/v3/best-practices/using-multiple-tabs

This snippet demonstrates explicit control over multiple tabs. It shows how to create new pages, navigate them to different URLs, and then extract data from each tab concurrently using `Promise.all`. This is ideal for complex scenarios requiring parallel operations across distinct tabs.

```typescript
// Create a second page
await stagehand.context.newPage();
const pages = stagehand.context.pages();

const githubPage = pages[0];
const pythonPage = pages[1];

// Navigate each page to different repositories
await githubPage.goto("https://github.com/browserbase/stagehand");
await pythonPage.goto("https://github.com/browserbase/stagehand-python");

// Extract data from both pages simultaneously
const [stagehandStars, stagehandPythonStars] = await Promise.all([
  stagehand.extract("extract the repository stars", { page: githubPage }),
  stagehand.extract("extract the repository stars", { page: pythonPage })
]);

console.log(`Stagehand stars: ${stagehandStars}`);
console.log(`Stagehand-Python stars: ${stagehandPythonStars}`);
```

--------------------------------

### Stagehand Initialization: Model Configuration Comparison (TypeScript)

Source: https://docs.stagehand.dev/v3/migrations/v2

Compares Stagehand initialization in v2 and v3, highlighting the consolidation of model configuration parameters. V3 unifies `modelName` and `modelClientOptions` into a single `model` parameter for simpler and more advanced configurations.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "BROWSERBASE",
  apiKey: process.env.BROWSERBASE_API_KEY,
  projectId: process.env.BROWSERBASE_PROJECT_ID,
  modelName: "openai/gpt-5",
  modelClientOptions: {
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: "https://custom-proxy.com/v1"
  }
});
```

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

// Option 1: String format (recommended for simplicity, auto-loads model API key from env)
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  apiKey: process.env.BROWSERBASE_API_KEY,
  projectId: process.env.BROWSERBASE_PROJECT_ID,
  model: "openai/gpt-5"
});

// Option 2: Object format (for advanced configuration)
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  apiKey: process.env.BROWSERBASE_API_KEY,
  projectId: process.env.BROWSERBASE_PROJECT_ID,
  model: {
    modelName: "gpt-5",
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: "https://custom-proxy.com/v1"
  }
});
```

--------------------------------

### Configure Cron Job for Vercel Function (JSON)

Source: https://docs.stagehand.dev/v2/best-practices/deployments

This JSON configuration for `vercel.json` sets up a cron job to periodically trigger a Vercel function. It specifies the function to run (`api/run.ts`), its maximum duration, and the schedule for the cron job (every hour in this example). This allows for automated, time-based execution of your Vercel functions.

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "functions": {
    "api/run.ts": {
      "maxDuration": 60
    }
  },
  "crons": [
    { "path": "/api/run", "schedule": "0 * * * *" }
  ]
}
```

--------------------------------

### Stagehand Observe Method: Element Verification

Source: https://docs.stagehand.dev/v3/best-practices/prompting-best-practices

Use the `observe()` method to discover actionable elements before performing actions with `act()`. This helps prevent errors by verifying element existence first.

```typescript
// Check for elements first
const loginButtons = await stagehand.observe("Find the login button");

if (loginButtons.length > 0) {
  await stagehand.act(loginButtons[0]);
} else {
  console.log("No login button found");
}
```

--------------------------------

### Example Workflow: Data Extraction Agent

Source: https://docs.stagehand.dev/integrations/langchain/configuration

An example of creating and invoking a LangGraph agent specifically for data extraction from a website. It demonstrates extracting headlines, dates, and author names into structured JSON.

```javascript
const extractionAgent = createReactAgent({
    llm,
    tools: stagehandToolkit.tools,
});

const result = await extractionAgent.invoke({
    messages: [{ 
        role: "user",
        content: `
            Go to news-website.com and extract:
            1. All article headlines
            2. Publication dates  
            3. Author names
            Format as structured JSON
        `
    }]
});

```

--------------------------------

### Stagehand Browserbase Advanced Configuration Example

Source: https://docs.stagehand.dev/configuration/browser

An example demonstrating comprehensive Browserbase session creation parameters within Stagehand. This includes project ID, proxy settings, region, timeouts, keep-alive options, detailed browser settings (stealth, ads, captchas, recording, viewport), and user metadata.

```javascript
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  apiKey: process.env.BROWSERBASE_API_KEY,
  projectId: process.env.BROWSERBASE_PROJECT_ID,
  browserbaseSessionCreateParams: {
    projectId: process.env.BROWSERBASE_PROJECT_ID!,
    proxies: true,
    region: "us-west-2",
    timeout: 3600, // 1 hour session timeout
    keepAlive: true, // Available on Startup plan
    browserSettings: {
      advancedStealth: false, // this is a Scale Plan feature - reach out to support@browserbase.com to enable
      blockAds: true,
      solveCaptchas: true,
      recordSession: false,
      viewport: {
        width: 1920,
        height: 1080,
      },
    },
    userMetadata: {
      userId: "automation-user-123",
      environment: "production",
    },
  },
});
```

--------------------------------

### Configure Browserbase Session for Stagehand (TypeScript)

Source: https://docs.stagehand.dev/v2/best-practices/computer-use

Initializes Stagehand with Browserbase environment settings, including API key, project ID, and specific browser dimensions for the session. This ensures that the Computer Use Agent operates with the correct viewport size for coordinate-based actions.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
	env: "BROWSERBASE",
	apiKey: process.env.BROWSERBASE_API_KEY /* API key for authentication */,
	projectId: process.env.BROWSERBASE_PROJECT_ID /* Project identifier */,
	
browserbaseSessionCreateParams: {
		projectId: process.env.BROWSERBASE_PROJECT_ID!,
		browserSettings: {
			blockAds: true,
			viewport: {
				width: 1024,
				height: 768,
			},
		},
	},
});

await stagehand.init();
```

--------------------------------

### DOM Optimization Before Stagehand - TypeScript

Source: https://docs.stagehand.dev/v3/best-practices/speed-optimization

Reduces DOM complexity before Stagehand processes the page by removing heavy elements like videos and iframes, and hiding complex animations. This speeds up Stagehand's DOM processing.

```typescript
// Remove heavy elements that slow down processing
await page.evaluate(() => {
  // Remove video elements
  document.querySelectorAll('video, iframe').forEach(el => el.remove());
  
  // Hide complex animations
  document.querySelectorAll('[style*="animation"]').forEach(el => {
    (el as HTMLElement).style.animation = 'none';
  });
});

// Then perform Stagehand operations
await stagehand.act("Click the submit button");
```

--------------------------------

### Execute Agent Task with Limited Steps

Source: https://docs.stagehand.dev/best-practices/computer-use

Executes an agent's task with a predefined maximum number of steps. This is useful for controlling the execution duration or complexity of the agent's actions, ensuring it completes within a set boundary.

```typescript
await agent.execute({
	instructions: "Apply for a library card at the San Francisco Public Library",
	maxSteps: 10,
});

```

--------------------------------

### Use Stagehand for Browser Automation (TypeScript)

Source: https://docs.stagehand.dev/v2/first-steps/installation

Demonstrates how to initialize Stagehand, navigate to a webpage, perform an action using natural language ('Click the sign in button'), and extract structured data based on a Zod schema. Requires Node.js runtime and environment variables to be set.

```typescript
import "dotenv/config";
import { Stagehand } from "@browserbasehq/stagehand";
import { z } from "zod/v3";

async function main() {
  const stagehand = new Stagehand({
    env: "BROWSERBASE"
  });

  await stagehand.init();
  const page = stagehand.page;

  await page.goto("https://example.com");
  
  // Act on the page
  await page.act("Click the sign in button");
  
  // Extract structured data
  const { title } = await page.extract({
    instruction: "extract the page title",
    schema: z.object({
      title: z.string(),
    }),
  });

  console.log(title);
  await stagehand.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
```

--------------------------------

### Agent Execution with Success Criteria (TypeScript)

Source: https://docs.stagehand.dev/v2/best-practices/prompting-best-practices

Highlights the importance of including clear success criteria in the `agent.execute` method's instructions in TypeScript. This allows the agent to verify task completion accurately.

```typescript
// Good - Clear success criteria
await agent.execute({
  instruction: "Add 3 smartphone cases to cart and confirm the cart shows exactly 3 items with total price",
  maxSteps: 20
});

// Bad - No validation
await agent.execute("Add some items to cart");
```

--------------------------------

### Stagehand Multi-Page Workflow (TypeScript)

Source: https://docs.stagehand.dev/v3/references/context

Illustrates a multi-page workflow using Stagehand in a local environment. This example shows how to navigate a main page, open additional pages, switch between them using setActivePage, and perform actions on specific pages before closing.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({ env: "LOCAL" });
await stagehand.init();
const context = stagehand.context;

// Start with main page
const mainPage = context.pages()[0];
await mainPage.goto("https://example.com");

// Open additional pages
const dashboardPage = await context.newPage("https://example.com/dashboard");
const settingsPage = await context.newPage("https://example.com/settings");

// Work with specific page
context.setActivePage(dashboardPage);
await stagehand.act("click the export button");

// Switch to another page
context.setActivePage(settingsPage);
await stagehand.act("enable notifications");

// Back to main page
context.setActivePage(mainPage);
await stagehand.act("click the logout button");

await stagehand.close();
```

--------------------------------

### Provide Specific Instructions for Better Results (TypeScript, Python)

Source: https://docs.stagehand.dev/v2/basics/agent

Enhance agent performance by providing detailed and specific instructions. Vague commands like 'Find a restaurant' lead to less precise outcomes compared to specific requests like 'Find Italian restaurants in Brooklyn that are open after 10pm and have outdoor seating'.

```typescript
await agent.execute("Find Italian restaurants in Brooklyn that are open after 10pm and have outdoor seating");
```

```python
result = await agent.execute("Find Italian restaurants in Brooklyn that are open after 10pm and have outdoor seating")
```

--------------------------------

### Combine Multiple MCP Integrations in TypeScript

Source: https://docs.stagehand.dev/best-practices/mcp-integrations

This code snippet illustrates how to configure a Stagehand agent with multiple MCP integrations simultaneously. It combines a direct URL for a search service with a pre-established connection object for a database. This allows the agent to leverage different external capabilities.

```typescript
const databaseClient = await connectToMCPServer(/* database config */);

const agent = stagehand.agent({
  integrations: [
    `https://search-service.example.com/mcp?apiKey=${process.env.SEARCH_API_KEY}`,
    databaseClient
  ],
  systemPrompt: `You have access to external tools for search and data storage. Use these tools strategically to complete tasks efficiently.`
});

```

--------------------------------

### Execute Computer Use Agent with Stagehand (TypeScript)

Source: https://docs.stagehand.dev/v2/best-practices/computer-use

Assigns a task to a Stagehand Computer Use Agent. It first navigates to a website, then configures the agent with a specified provider (Anthropic or OpenAI), model, custom instructions, and API key. Finally, it executes the agent to perform a given task.

```typescript
await stagehand.page.goto("https://www.google.com");

const agent = stagehand.agent({
	// You can use either OpenAI or Anthropic
	provider: "anthropic",
	// The model to use (computer-use-preview for OpenAI)
	model: "claude-sonnet-4-20250514",

	// Customize the system prompt
	instructions: `You are a helpful assistant that can use a web browser.
	Do not ask follow up questions, the user will trust your judgement.`,

	// Customize the API key
	options: {
		apiKey: process.env.ANTHROPIC_API_KEY,
	},
});

// Execute the agent
await agent.execute("Apply for a library card at the San Francisco Public Library");
```

--------------------------------

### Install @ai-sdk/amazon-bedrock for yarn

Source: https://docs.stagehand.dev/v3/configuration/models

Installs the Amazon Bedrock provider for the Vercel AI SDK using yarn. This is the first step to integrate Amazon Bedrock models with Stagehand.

```bash
yarn add @ai-sdk/amazon-bedrock
```

--------------------------------

### Advanced StagehandTool Configuration

Source: https://docs.stagehand.dev/v3/integrations/crew-ai/configuration

Demonstrates advanced configuration options for the StagehandTool, such as setting DOM settlement timeouts, running in headless mode, enabling self-healing, waiting for CAPTCHAs, and adjusting verbosity.

```python
stagehand_tool = StagehandTool(
    api_key=browserbase_api_key,
    project_id=browserbase_project_id,
    model_api_key=model_api_key,
    model_name=AvailableModel.CLAUDE_3_7_SONNET_LATEST,
    dom_settle_timeout_ms=5000,  # Wait longer for DOM to settle
    headless=True,  # Run browser in headless mode
    self_heal=True,  # Attempt to recover from errors
    wait_for_captcha_solves=True,  # Wait for CAPTCHA solving
    verbose=1,  # Control logging verbosity (0-3)
)
```

--------------------------------

### Install @ai-sdk/google for yarn

Source: https://docs.stagehand.dev/v3/configuration/models

Installs the Google provider for the Vercel AI SDK using yarn. This is the first step to integrate Google AI models with Stagehand.

```bash
yarn add @ai-sdk/google
```

--------------------------------

### Observe Specific Element Types (Python)

Source: https://docs.stagehand.dev/v2/best-practices/prompting-best-practices

Illustrates using the `page.observe` method with precise element descriptions in Python. This practice ensures the agent can accurately identify and interact with the intended elements.

```python
# Good - Specific element types
submit_buttons = await page.observe("Find submit button in the form")
dropdowns = await page.observe("Find the state dropdown menu")

# Bad - Too vague
elements = await page.observe("Find submit")
things = await page.observe("Find state selection")
```

--------------------------------

### Extract Page Text (Python)

Source: https://docs.stagehand.dev/v2/basics/extract

Illustrates calling the `extract` function with no parameters in Python to obtain the full text content of the page.

```python
pageText = await page.extract()
```

--------------------------------

### Manage Multi-Page Workflows

Source: https://docs.stagehand.dev/v3/first-steps/ai-rules

Illustrates managing multi-page workflows by opening multiple pages and performing actions on specific pages. It shows how to get existing pages, create new ones, and direct actions like 'click' or 'extract' to a particular page using the 'page' option. Dependencies include the 'stagehand' library and Playwright's context.

```typescript
const page1 = stagehand.context.pages()[0];
  await page1.goto("https://example.com");

  const page2 = await stagehand.context.newPage();
  await page2.goto("https://example2.com");

  // Act/extract/observe operate on the current active page by default
  // Pass { page } option to target a specific page
  await stagehand.act("click button", { page: page1 });
  await stagehand.extract("get title", { page: page2 });
```

--------------------------------

### Stagehand Constructor

Source: https://docs.stagehand.dev/v2/references/stagehand

Initializes the Stagehand library. This is the primary entry point for using Stagehand's functionalities. It requires specifying the environment and can be further configured with API keys, project IDs, and various other options for managing browser sessions and LLM interactions.

```APIDOC
## Stagehand Constructor

### Description
Initializes the Stagehand library, setting up the environment and configurations for browser automation and LLM interactions.

### Method
`new Stagehand(options)`

### Parameters
#### Constructor Parameters
- **env** (string) - Required - The environment to use for Stagehand. Options: `"BROWSERBASE"` (for cloud execution) or `"LOCAL"` (for local execution).
- **apiKey** (string) - Optional - Your Browserbase API key. Required when `env` is `"BROWSERBASE"`.
- **projectId** (string) - Optional - Your Browserbase project ID. Required when `env` is `"BROWSERBASE"`.
- **verbose** (0 | 1 | 2) - Optional - Verbosity level for logging.
- **llmProvider** (LLMProvider) - Optional - Specifies the LLM provider to use.
- **logger** (function) - Optional - A custom logger function.
- **domSettleTimeoutMs** (number) - Optional - Timeout in milliseconds for DOM settling.
- **browserbaseSessionCreateParams** (object) - Optional - Parameters for creating a Browserbase session.
- **enableCaching** (boolean) - Optional - Enables or disables caching.
- **browserbaseSessionID** (string) - Optional - ID of an existing Browserbase session to resume.
- **modelName** (AvailableModel) - Optional - The name of the model to use.
- **llmClient** (LLMClient) - Optional - An instance of an LLM client.
- **modelClientOptions** (ClientOptions) - Optional - Options for the LLM client.
- **systemPrompt** (string) - Optional - A system prompt to guide the LLM.
- **useAPI** (boolean) - Optional - Whether to use the API.
- **waitForCaptchaSolves** (boolean) - Optional - Whether to wait for captcha solves in Browserbase environment.
- **localBrowserLaunchOptions** (LocalBrowserLaunchOptions) - Optional - Options for launching a local browser. Used when `env` is `"LOCAL"`.
- **logInferenceToFile** (boolean) - Optional - Logs inference to a file.
- **selfHeal** (boolean) - Optional - Enables self-healing capabilities.
- **disablePino** (boolean) - Optional - Disables Pino logging.
- **experimental** (boolean) - Optional - Enables experimental features.

### Initialization Example (TypeScript)
```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "BROWSERBASE",
  apiKey: "YOUR_API_KEY",
  projectId: "YOUR_PROJECT_ID",
  // ... other options
});
await stagehand.init();
```

### Initialization Example (Python)
```python
from stagehand import Stagehand

stagehand = Stagehand(
    env="BROWSERBASE",
    api_key="YOUR_API_KEY",
    project_id="YOUR_PROJECT_ID",
    # ... other options
)
await stagehand.init()
```
```

--------------------------------

### Initialize Stagehand with Default Gemini Model

Source: https://docs.stagehand.dev/configuration/models

This snippet demonstrates initializing the Stagehand agent with a default model, specifically Gemini. The environment is set to 'BROWSERBASE', and the model is specified as 'google/gemini-2.5-flash'. API keys are automatically loaded from environment variables.

```javascript
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  model: "google/gemini-2.5-flash",
  // GOOGLE_GENERATIVE_AI_API_KEY is auto-loaded from .env
  // ... other stagehand options
});

// Agent will use google/gemini-2.5-flash
const agent = stagehand.agent();

```

--------------------------------

### Extract Repository Name (TypeScript)

Source: https://docs.stagehand.dev/v2/basics/extract

Demonstrates a basic usage of the `extract` function in TypeScript to extract a specific piece of information, the repository name, from a webpage.

```typescript
page.extract("extract the name of the repository");
```

--------------------------------

### More Precise Element Targeting in TypeScript

Source: https://docs.stagehand.dev/v2/basics/act

This TypeScript example shows how to improve element targeting accuracy in web automation. It contrasts a generic click action with more specific instructions, including visual cues and contextual information. It also demonstrates using `observe()` to preview and confirm the intended element before acting.

```typescript
// More precise element targeting
// Instead of:
// await page.act("click the button");

// Use specific context:
// await page.act("click the red 'Delete' button next to the user John Smith");

// Or preview with observe first:
const [action] = await page.observe("click the submit button in the checkout form");
if (action.description.includes("checkout")) {
  await page.act(action);
}
```

--------------------------------

### Fetching Raw Response Body

Source: https://docs.stagehand.dev/v3/references/response

Asynchronously fetches the raw response body as a Buffer. The buffer is automatically base64-decoded if the browser sends it encoded. Stagehand manages the timing for body availability.

```typescript
await response.body(): Promise<Buffer>
```

--------------------------------

### Configure Browserbase and LLM API Keys (Shell)

Source: https://docs.stagehand.dev/integrations/crew-ai/configuration

Sets up essential API keys as environment variables for Browserbase and a chosen Large Language Model (LLM) like OpenAI or Anthropic. These keys are required for authentication and operation of the tools.

```bash
BROWSERBASE_API_KEY="your-browserbase-api-key"
BROWSERBASE_PROJECT_ID="your-browserbase-project-id"
OPENAI_API_KEY="your-openai-api-key"
ANTHROPIC_API_KEY="your-anthropic-api-key"
```

--------------------------------

### Configure Local Browser for Stagehand (Python)

Source: https://docs.stagehand.dev/v2/best-practices/computer-use

Initializes Stagehand for local execution in Python, setting the environment to 'LOCAL' and defining browser launch options. This configuration includes specifying the viewport width and height, crucial for Computer Use Agents that utilize screen coordinates for actions.

```python
from stagehand import Stagehand, StagehandConfig

stagehand = Stagehand(StagehandConfig(
    env="LOCAL",
    local_browser_launch_options={
        "headless": False,
        "viewport": {
            "width": 1024,
            "height": 768,
        },
    }
))

await stagehand.init()
```

--------------------------------

### Initialize Stagehand with OpenAI GPT Model

Source: https://docs.stagehand.dev/v3/configuration/models

Initializes the Stagehand SDK with the OpenAI GPT-5 model. It requires the `OPENAI_API_KEY` to be set in the environment. The `Stagehand` class is imported from '@browserbasehq/stagehand'.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "BROWSERBASE",
  model: "openai/gpt-5"
  // API key auto-loads from OPENAI_API_KEY - set in your .env
});

await stagehand.init();
```

--------------------------------

### Basic Local Stagehand Setup

Source: https://docs.stagehand.dev/configuration/browser

Initializes Stagehand for local environment usage. It requires setting the environment to 'LOCAL' and then calling the init() method to establish a session. The session ID is then logged to the console.

```javascript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "LOCAL"
});
  
await stagehand.init();
console.log("Session ID:", stagehand.sessionId);
```

--------------------------------

### Create Project Structure

Source: https://docs.stagehand.dev/v2/best-practices/deployments

Creates the necessary directory and file structure for a Vercel project deploying Stagehand. This includes an 'api' directory for the runtime code, and configuration files.

```bash
mkdir -p api
touch api/run.ts package.json vercel.json tsconfig.json
```

--------------------------------

### Initialize Stagehand with Azure GPT Model

Source: https://docs.stagehand.dev/v3/configuration/models

Initializes the Stagehand SDK with the Azure GPT-5 model. It requires the `AZURE_API_KEY` to be set in the environment. The `Stagehand` class is imported from '@browserbasehq/stagehand'.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "BROWSERBASE",
  model: "azure/gpt-5"
  // API key auto-loads from AZURE_API_KEY - set in your .env
});

await stagehand.init();
```

--------------------------------

### Agent Integration with Exa Search (TypeScript)

Source: https://docs.stagehand.dev/v2/basics/agent

Shows how to integrate an agent with the Exa search tool using MCP. This allows the agent to perform web searches for current information before browsing.

```typescript
const agent = stagehand.agent({
  provider: "openai",
  model: "computer-use-preview",
  integrations: [
    `https://mcp.exa.ai/mcp?exaApiKey=${process.env.EXA_API_KEY}`,
  ],
  instructions: `You have access to web search through Exa. Use it to find current information before browsing.`,
  options: {
    apiKey: process.env.OPENAI_API_KEY,
  },
});

await agent.execute("Search for the best headphones of 2025 and go through checkout for the top recommendation");
```

--------------------------------

### Array Handling: Python

Source: https://docs.stagehand.dev/v2/best-practices/prompting-best-practices

Demonstrates proper array handling in Python schemas for Stagehand. It illustrates the correct method of wrapping arrays within an object using Pydantic models and highlights that bare arrays are not supported.

```python
from pydantic import BaseModel
  from typing import List

  # Good - Array wrapped in object
  class Apartment(BaseModel):
      address: str
      rent: float

  class Listings(BaseModel):
      apartments: List[Apartment]

  listings = await page.extract(
    "Extract all apartment listings",
    schema=Listings
  )

  # Bad - Bare array (not supported)
  # Don't do this - arrays must be wrapped in objects
```

--------------------------------

### Install @ai-sdk/amazon-bedrock for npm

Source: https://docs.stagehand.dev/v3/configuration/models

Installs the Amazon Bedrock provider for the Vercel AI SDK using npm. This is the first step to integrate Amazon Bedrock models with Stagehand.

```bash
npm install @ai-sdk/amazon-bedrock
```

--------------------------------

### Getting Response HTTP Status Code

Source: https://docs.stagehand.dev/v3/references/response

Fetches the HTTP status code of the response. This is a synchronous operation.

```typescript
response.status(): number
```

--------------------------------

### Initialize Anthropic Computer Use Agent (TypeScript)

Source: https://docs.stagehand.dev/v3/basics/agent

Demonstrates the setup for a Stagehand agent using Anthropic's computer use model. This involves providing the model name, API key, system prompt, and execution parameters for automated browser tasks.

```typescript
const agent = stagehand.agent({
    cua: true,
    model: {
        modelName: "anthropic/claude-sonnet-4-20250514",
        apiKey: process.env.ANTHROPIC_API_KEY
    },
    systemPrompt: "You are a helpful assistant...",
});

await agent.execute({
    instruction: "Go to Hacker News and find the most controversial post from today, then read the top 3 comments and summarize the debate.",
    maxSteps: 20,
    highlightCursor: true
})
```

--------------------------------

### Manual Multitab Management and Parallel Extraction

Source: https://docs.stagehand.dev/v2/best-practices/using-multiple-tabs

This snippet illustrates explicit control over multiple tabs using Stagehand. It involves creating new pages within the existing context, navigating them independently, and extracting data concurrently using `Promise.all` (TypeScript) or sequential awaits (Python). This approach is useful for scenarios requiring parallel processing across different pages.

```typescript
// Create a second page
await stagehand.context.newPage();
const pages = stagehand.context.pages();

const githubPage = pages[0];
const pythonPage = pages[1];

// Navigate each page to different repositories
await githubPage.goto("https://github.com/browserbase/stagehand");
await pythonPage.goto("https://github.com/browserbase/stagehand-python");

// Extract data from both pages simultaneously
const [stagehandStars, stagehandPythonStars] = await Promise.all([
  githubPage.extract("extract the repository stars"),
  pythonPage.extract("extract the repository stars")
]);

console.log(`Stagehand stars: ${stagehandStars}`);
console.log(`Stagehand-Python stars: ${stagehandPythonStars}`);
```

```python
# Create a second page
await stagehand.context.new_page()
pages = stagehand.context.pages()

github_page = pages[0]
python_page = pages[1]

# Navigate each page to different repositories  
await github_page.goto("https://github.com/browserbase/stagehand")
await python_page.goto("https://github.com/browserbase/stagehand-python")

# Extract data from both pages
stagehand_stars = await github_page.extract("extract the repository stars")
stagehand_python_stars = await python_page.extract("extract the repository stars")

print(f"Stagehand stars: {stagehand_stars}")
print(f"Stagehand-Python stars: {stagehand_python_stars}")
```

--------------------------------

### multi_browserbase_stagehand_act_session

Source: https://docs.stagehand.dev/v2/integrations/mcp/tools

Perform an action in a specific browser session using natural language. Requires a session ID and the action to perform.

```APIDOC
## multi_browserbase_stagehand_act_session

### Description
Perform an action in a specific browser session using natural language.

### Method
POST

### Endpoint
/websites/stagehand_dev/multi_browserbase_stagehand_act_session

### Parameters
#### Path Parameters
- **sessionId** (string) - Required - The session ID to use
- **action** (string) - Required - The action to perform

### Request Body
```json
{
  "sessionId": "string",
  "action": "string"
}
```

### Response
#### Success Response (200)
- **status** (string) - Indicates success or failure of the operation.

#### Response Example
```json
{
  "status": "success"
}
```
```

--------------------------------

### Implement Budget Controls with Stagehand

Source: https://docs.stagehand.dev/best-practices/cost-optimization

Demonstrates a `BudgetGuard` class to set and enforce daily spending limits. It throws an error if the estimated cost of an operation exceeds the remaining budget.

```javascript
class BudgetGuard {
  private dailySpend = 0;
  private maxDailyBudget: number;
  
  constructor(maxDailyBudget: number = 25) {
    this.maxDailyBudget = maxDailyBudget;
  }
  
  checkBudget(estimatedCost: number): void {
    if (this.dailySpend + estimatedCost > this.maxDailyBudget) {
      throw new Error(`Daily budget exceeded: $${this.maxDailyBudget}`);
    }
    this.dailySpend += estimatedCost;
  }
}


```

--------------------------------

### Handle Navigation Errors in TypeScript

Source: https://docs.stagehand.dev/v3/references/page

Demonstrates how to catch navigation errors, such as timeouts or network issues, when using `page.goto()`. This example uses a try-catch block to log the error message if the navigation fails.

```typescript
try {
  await page.goto("https://example.com");
} catch (error) {
  console.error("Navigation failed:", error.message);
}
```

--------------------------------

### Browserbase Stagehand Navigate

Source: https://docs.stagehand.dev/v2/integrations/mcp/tools

Navigates the browser to a specified URL. This is a core function for initiating web automation tasks.

```APIDOC
## browserbase_stagehand_navigate

### Description
Navigate to any URL in the browser.

### Method
POST

### Endpoint
/browserbase_stagehand_navigate

### Parameters
#### Request Body
- **url** (string) - Required - The URL to navigate to

### Request Example
```json
{
  "url": "https://example.com"
}
```

### Response
#### Success Response (200)
(No specific response fields defined in the source, typically an acknowledgement of action)

#### Response Example
```json
{
  "status": "success"
}
```
```

--------------------------------

### Stagehand Constructor

Source: https://docs.stagehand.dev/v3/references/stagehand

Initializes a new Stagehand instance. The constructor accepts an options object to configure the environment, API keys, browser launch parameters, and AI/LLM settings.

```APIDOC
## new Stagehand()

### Description
Creates a new Stagehand instance.

### Method
`new Stagehand(options: V3Options)`

### Parameters
#### Request Body
- **env** (string) - Required - Environment to run the browser in. Options: `"LOCAL"` or `"BROWSERBASE"`.
- **apiKey** (string) - Optional - Browserbase API key. Required when `env` is `"BROWSERBASE"`. Can also be set via `BROWSERBASE_API_KEY` environment variable.
- **projectId** (string) - Optional - Browserbase project ID. Required when `env` is `"BROWSERBASE"`. Can also be set via `BROWSERBASE_PROJECT_ID` environment variable.
- **browserbaseSessionID** (string) - Optional - Resume an existing Browserbase session by ID.
- **browserbaseSessionCreateParams** (object) - Optional - Additional parameters for Browserbase session creation.
- **localBrowserLaunchOptions** (object) - Optional - Configuration for local Chrome/Chromium browser.
  - **headless** (boolean) - Optional - Run browser in headless mode. Default: `true`.
  - **executablePath** (string) - Optional - Path to Chrome/Chromium executable.
  - **args** (string[]) - Optional - Additional Chrome launch arguments.
  - **userDataDir** (string) - Optional - Path to user data directory for browser profile.
  - **viewport** ({ width: number; height: number }) - Optional - Default viewport size.
  - **devtools** (boolean) - Optional - Auto-open DevTools for each tab. Default: `false`.
  - **proxy** (object) - Optional - Proxy configuration with properties: `server`, `bypass`, `username`, `password`.
  - **ignoreHTTPSErrors** (boolean) - Optional - Ignore HTTPS certificate errors. Default: `false`.
  - **cdpUrl** (string) - Optional - Attach to existing Chrome instance via CDP WebSocket URL.
- **model** (ModelConfiguration) - Optional - AI/LLM configuration.
- **llmClient** (LLMClient) - Optional - Custom LLM client.
- **systemPrompt** (string) - Optional - Custom system prompt for LLM.
- **selfHeal** (boolean) - Optional - Enable self-healing capabilities. Default: `false`.
- **experimental** (boolean) - Optional - Enable experimental features. Default: `false`.
- **domSettleTimeout** (number) - Optional - Timeout in milliseconds for DOM settling. Default: `2000`.
- **cacheDir** (string) - Optional - Directory for caching browser data.
- **verbose** (0 | 1 | 2) - Optional - Verbosity level for logging. Default: `0`.
- **logInferenceToFile** (boolean) - Optional - Log inference results to a file. Default: `false`.
- **disablePino** (boolean) - Optional - Disable Pino logging. Default: `false`.
- **logger** ((line: LogLine) => void) - Optional - Custom logger function.

### Request Example
```json
{
  "env": "LOCAL",
  "localBrowserLaunchOptions": {
    "headless": false,
    "executablePath": "/usr/bin/google-chrome"
  },
  "verbose": 2
}
```

### Response
#### Success Response (200)
- **Stagehand instance** (object) - A new instance of the Stagehand class is returned.

#### Response Example
```javascript
// Stagehand instance created successfully
const stagehand = new Stagehand({ env: "LOCAL" });
await stagehand.init();
```
```

--------------------------------

### Initialize Stagehand with DeepSeek Model

Source: https://docs.stagehand.dev/v3/configuration/models

Initializes the Stagehand SDK with the DeepSeek-chat model. It requires the `DEEPSEEK_API_KEY` to be set in the environment. The `Stagehand` class is imported from '@browserbasehq/stagehand'.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "BROWSERBASE",
  model: "deepseek/deepseek-chat"
  // API key auto-loads from DEEPSEEK_API_KEY - set in your .env
});

await stagehand.init();
```

--------------------------------

### Manage Active Page and Create New Pages with Stagehand

Source: https://docs.stagehand.dev/v3/references/context

Initialize Stagehand, get the current active page, create a new page (which becomes active), and navigate the new page. This demonstrates basic context and page manipulation.

```typescript
const stagehand = new Stagehand({ env: "LOCAL" });
await stagehand.init();

// Get the current active page
const activePage = stagehand.context.activePage();

// Create a new page - it becomes active
const newPage = await stagehand.context.newPage();

// Now context.activePage() returns newPage
await newPage.goto("https://example.com");
```

--------------------------------

### Stagehand Multi-Page Execution Example

Source: https://docs.stagehand.dev/v3/references/agent

Demonstrates executing tasks across multiple pages. This example shows how to get an existing page, create a new page, navigate them, and execute an agent's task on a specific page.

```typescript
const page1 = stagehand.context.pages()[0];
const page2 = await stagehand.context.newPage();

const agent = stagehand.agent();

// Execute on specific page
await page2.goto("https://example.com/dashboard");
const result = await agent.execute({
  instruction: "Export the data table",
  page: page2
});

```

--------------------------------

### Session Pooling with Stagehand

Source: https://docs.stagehand.dev/v2/best-practices/cost-optimization

Manages browser sessions by reusing existing Stagehand instances for specific task types. This avoids the overhead of initializing a new browser session for each task. It utilizes a Map to store and retrieve active sessions.

```typescript
class SessionManager {
    private sessions = new Map<string, Stagehand>();
    
    async getSession(taskType: string): Promise<Stagehand> {
      if (this.sessions.has(taskType)) {
        return this.sessions.get(taskType)!;
      }
      
      const stagehand = new Stagehand({ env: "BROWSERBASE" });
      await stagehand.init();
      this.sessions.set(taskType, stagehand);
      return stagehand;
    }
  }
```

```python
class SessionManager:
    def __init__(self):
        self.sessions = {}
    
    async def get_session(self, task_type: str):
        if task_type in self.sessions:
            return self.sessions[task_type]
        
        stagehand = Stagehand(env="BROWSERBASE")
        await stagehand.init()
        self.sessions[task_type] = stagehand
        return stagehand
```

--------------------------------

### Stagehand API Endpoint (Node.js)

Source: https://docs.stagehand.dev/v2/best-practices/deployments

Defines a Vercel Node.js HTTP endpoint to initialize and run Stagehand. It configures Stagehand with Browserbase environment, API keys, project ID, and model details, then navigates to a URL, performs an action, extracts data, and closes the session. Error handling is included.

```typescript
// api/run.ts
import type { VercelRequest, VercelResponse } from "@vercel/node";
import { Stagehand } from "@browserbasehq/stagehand";
import { z } from "zod/v3";

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  try {
    const stagehand = new Stagehand({
      env: "BROWSERBASE",
      apiKey: process.env.BROWSERBASE_API_KEY!,
      projectId: process.env.BROWSERBASE_PROJECT_ID!,
      disablePino: true,
      modelName: "google/gemini-2.5-flash",
      modelClientOptions: {
        apiKey: process.env.GOOGLE_API_KEY!,
      },
      // optional session params
      browserbaseSessionCreateParams: {
        projectId: process.env.BROWSERBASE_PROJECT_ID!,
        region: "us-west-2",
        browserSettings: {
          blockAds: true,
        },
      },
    });

    await stagehand.init();
    const page = stagehand.page;

    await page.goto("https://www.stagehand.dev/");
    await page.act("click the evals button");

    const { extraction } = await page.extract("extract the fastest model");
    const data = { model: extraction ?? "" };

    await stagehand.close();

    res.status(200).json({ ok: true, data: data.model });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    res.status(500).json({ ok: false, error: msg });
  }
}
```

--------------------------------

### Configure Browserbase for Local SHTTP

Source: https://docs.stagehand.dev/v3/integrations/mcp/setup

This JSON configuration is for connecting to a locally self-hosted Browserbase MCP server using SHTTP. It specifies the local URL where the server is running and the necessary environment variables for authentication.

```json
{
  "mcpServers": {
    "browserbase": {
      "url": "http://localhost:8931/mcp",
      "env": {
        "BROWSERBASE_API_KEY": "your_api_key",
        "BROWSERBASE_PROJECT_ID": "your_project_id",
        "GEMINI_API_KEY": "your_gemini_api_key"
      }
    }
  }
}
```

--------------------------------

### Advanced Configuration for Extract (TypeScript)

Source: https://docs.stagehand.dev/v3/basics/extract

This example illustrates advanced configuration options for the `extract()` function, allowing customization of the LLM model, request timeout, and the scope of the extraction using a CSS or XPath selector.

```typescript
const result = await stagehand.extract("extract the repository name", {
  model: "anthropic/claude-sonnet-4-5",
  timeout: 30000,
  selector: "//header" // Focus on specific area
});
```

--------------------------------

### Automatic Waiting with Locators in TypeScript

Source: https://docs.stagehand.dev/v3/references/locator

Illustrates how locators in Stagehand Dev automatically wait for elements to exist before performing actions like clicking. This simplifies asynchronous operations.

```typescript
// Locators automatically wait during actions
const dynamicButton = page.locator("button.dynamic");
await dynamicButton.click(); // Waits for element to exist
```

--------------------------------

### Observe + Act Pattern for Safe Actions (TypeScript)

Source: https://docs.stagehand.dev/v3/first-steps/ai-rules

Safely performs actions by first observing potential actions based on an instruction and then executing the first observed action. This pattern helps mitigate issues from unexpected DOM changes. It supports targeting specific pages.

```typescript
const instruction = "Click the sign in button";

// Get candidate actions
const actions = await stagehand.observe(instruction);

// Execute the first action
await stagehand.act(actions[0]);

// To target a specific page:
const actionsOnPage2 = await stagehand.observe("select blue as the favorite color", {
  page: page2,
});
await stagehand.act(actionsOnPage2[0], { page: page2 });
```

--------------------------------

### Extract Product Data Across Pages (JavaScript)

Source: https://docs.stagehand.dev/v2/basics/extract

This JavaScript snippet demonstrates how to iterate through a list of page numbers, navigate to each page, and extract product data using a specified schema. It includes a timeout for the extraction process and aggregates the product data from all pages.

```javascript
for (const pageNum of pageNumbers) {
  await page.act(`navigate to page ${pageNum}`);
  
  const pageData = await page.extract({
    instruction: "extract product data from the current page only",
    schema: ProductPageSchema,
    timeoutMs: 60000 // 60 second timeout
  });
  
  allData.push(...pageData.products);
}
```

--------------------------------

### Extract with No Parameters (TypeScript)

Source: https://docs.stagehand.dev/v3/basics/extract

This code snippet shows how to call `extract()` without any parameters. In this mode, it returns the accessibility tree representation of the page without applying any LLM processing, providing raw page structure information.

```typescript
const result = await stagehand.extract();
```

--------------------------------

### Install @ai-sdk/google for npm

Source: https://docs.stagehand.dev/v3/configuration/models

Installs the Google provider for the Vercel AI SDK using npm. This is the first step to integrate Google AI models with Stagehand.

```bash
npm install @ai-sdk/google
```

--------------------------------

### Initialize Stagehand with Browserbase Session

Source: https://docs.stagehand.dev/v3/integrations/selenium

Initializes the Stagehand instance, connecting it to the previously created Browserbase session using its ID. Configures Stagehand with environment, session ID, model, and verbosity.

```typescript
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  browserbaseSessionID: session.id,
  model: "openai/gpt-5",
  verbose: 2,
});

await stagehand.init();
```

--------------------------------

### Array Handling: TypeScript

Source: https://docs.stagehand.dev/v2/best-practices/prompting-best-practices

Shows the correct way to handle arrays in TypeScript schemas for Stagehand extraction. It emphasizes wrapping arrays within an object for reliability, contrasting it with the incorrect practice of using a bare array.

```typescript
// Good - Array wrapped in object
  const listings = await page.extract({
    instruction: "Extract all apartment listings",
    schema: z.object({
      apartments: z.array(z.object({
        address: z.string(),
        rent: z.number()
      }))
    })
  });

  // Bad - Bare array
  const listings = await page.extract({
    instruction: "Extract apartment listings",
    schema: z.array(z.string()) // Don't do this
  });
```

--------------------------------

### Initialize OpenAI Computer Use Agent (TypeScript)

Source: https://docs.stagehand.dev/v3/basics/agent

Sets up a Stagehand agent utilizing OpenAI's computer use model. The configuration includes specifying the model name, API key, a system prompt, and options for execution such as max steps and cursor highlighting.

```typescript
const agent = stagehand.agent({
    cua: true,
    model: {
        modelName: "openai/computer-use-preview",
        apiKey: process.env.OPENAI_API_KEY
    },
    systemPrompt: "You are a helpful assistant...",
});

await agent.execute({
    instruction: "Go to Hacker News and find the most controversial post from today, then read the top 3 comments and summarize the debate.",
    maxSteps: 20,
    highlightCursor: true
})
```

--------------------------------

### Agent Execution with Success Criteria (Python)

Source: https://docs.stagehand.dev/v2/best-practices/prompting-best-practices

Demonstrates in Python how to define explicit success criteria within the `agent.execute` instructions. This ensures the agent can confirm the task has been completed successfully and according to requirements.

```python
# Good - Clear success criteria
await agent.execute(
  instruction="Add 3 smartphone cases to cart and confirm the cart shows exactly 3 items with total price",
  max_steps=20
)

# Bad - No validation
await agent.execute("Add some items to cart")
```

--------------------------------

### Stagehand Navigation Response API

Source: https://docs.stagehand.dev/v3/references/response

This section details the methods available on the Response object returned by Stagehand navigation helpers like page.goto(). It covers obtaining the response, inspecting status and metadata, accessing headers, and retrieving the response body.

```APIDOC
## Overview

The `Response` object in Stagehand mirrors Playwright's `Response` interface and is returned from navigation helpers such as `page.goto()`, `page.reload()`, `page.goBack()`, and `page.goForward()`. It provides a convenient way to inspect the HTTP metadata associated with a navigation, retrieve the response body on demand, and monitor when the underlying request finishes. Stagehand automatically returns `null` for navigations that do not yield a network request.

### Getting a Response

Example usage:
```typescript
const response = await page.goto("https://example.com", {
  waitUntil: "networkidle",
});

if (!response) {
  throw new Error("Navigation did not produce a network response");
}

console.log("Status", response.status(), response.statusText());
const body = await response.text();
```

When a navigation does not produce a response object, `null` is returned:
```typescript
const inline = await page.goto("data:text/html,<h1>inline</h1>");
if (inline === null) {
  // No network fetch happened; handle accordingly
}
```

## Status & Metadata

### url()

*   **Method**: `response.url()`
*   **Description**: Returns the final URL associated with the navigation request.
*   **Returns**: `string`

### status()

*   **Method**: `response.status()`
*   **Description**: Returns the HTTP status code.
*   **Returns**: `number`

### statusText()

*   **Method**: `response.statusText()`
*   **Description**: Returns the human-readable status text (e.g., `OK`).
*   **Returns**: `string`

### ok()

*   **Method**: `response.ok()`
*   **Description**: Convenience helper that resolves to `true` for 2xx responses and `false` otherwise.
*   **Returns**: `boolean`

### frame()

*   **Method**: `response.frame()`
*   **Description**: Returns the Stagehand `Frame` that initiated the navigation. Returns `null` when the frame is no longer available.
*   **Returns**: `Frame | null`

### fromServiceWorker()

*   **Method**: `response.fromServiceWorker()`
*   **Description**: Indicates whether the response was served from a Service Worker fetch handler.
*   **Returns**: `boolean`

### securityDetails()

*   **Method**: `await response.securityDetails()`
*   **Description**: Resolves with TLS/security metadata when available. Returns `null` for insecure or non-network responses.
*   **Returns**: `Promise<Protocol.Network.SecurityDetails | null>`

### serverAddr()

*   **Method**: `await response.serverAddr()`
*   **Description**: Provides the remote IP/port reported by Chrome, when known.
*   **Returns**: `Promise<{ ipAddress: string; port: number } | null>`

## Header Helpers

### headers()

*   **Method**: `response.headers()`
*   **Description**: Returns a lowercase header map.
*   **Returns**: `Record<string, string>`

### allHeaders()

*   **Method**: `await response.allHeaders()`
*   **Description**: Includes additional headers surfaced via Chrome’s `responseReceivedExtraInfo` event.
*   **Returns**: `Promise<Record<string, string>>`

### headerValue()

*   **Method**: `await response.headerValue(name: string)`
*   **Description**: Returns a comma-joined string of all values for the specified header. Resolves to `null` when the header is absent.
*   **Parameters**:
    *   `name` (string) - Required - The name of the header.
*   **Returns**: `Promise<string | null>`

### headerValues()

*   **Method**: `await response.headerValues(name: string)`
*   **Description**: Returns an array of header values, keeping multiple entries separate.
*   **Parameters**:
    *   `name` (string) - Required - The name of the header.
*   **Returns**: `Promise<string[]>`

### headersArray()

*   **Method**: `await response.headersArray()`
*   **Description**: Returns the header list while preserving the original casing and order.
*   **Returns**: `Promise<Array<{ name: string; value: string }>>`

## Body Helpers

*Note: All body helper calls (`body()`, `text()`, `json()`) only succeed once the browser reports the response body is available. Stagehand handles this timing automatically.*

### body()

*   **Method**: `await response.body()`
*   **Description**: Fetches the raw response body. The buffer is base64-decoded for you when Chrome sends it that way.
*   **Returns**: `Promise<Buffer>`

### text()

*   **Method**: `await response.text()`
*   **Description**: Returns the response body decoded as UTF-8 text.
*   **Returns**: `Promise<string>`

### json()

*   **Method**: `await response.json<T = unknown>()`
*   **Description**: Parses the response body as JSON. Throws if the body cannot be parsed or is not valid JSON.
*   **Returns**: `Promise<T>`

```

--------------------------------

### Initialize Stagehand Agent with Default Model (TypeScript)

Source: https://docs.stagehand.dev/v3/configuration/models

This snippet shows how to initialize the Stagehand class and create an agent that uses the same model specified for Stagehand. It highlights that the GOOGLE_GENERATIVE_AI_API_KEY is automatically loaded from the environment.

```typescript
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  model: "google/gemini-2.5-flash",
  // GOOGLE_GENERATIVE_AI_API_KEY is auto-loaded from .env
  // ... other stagehand options
});

// Agent will use google/gemini-2.5-flash
const agent = stagehand.agent();
```

--------------------------------

### Tab Management: Organize and Switch Pages

Source: https://docs.stagehand.dev/v3/references/context

This pattern shows how to create and store page objects with descriptive keys for easy access and switching between different pages using `context.setActivePage()`. It's useful for organizing multiple tabs by purpose.

```typescript
// Keep track of pages by purpose
const pages = {
  home: await context.newPage("https://example.com"),
  dashboard: await context.newPage("https://example.com/dashboard"),
  settings: await context.newPage("https://example.com/settings")
};

// Switch between tabs
context.setActivePage(pages.dashboard);
await stagehand.act("view report");

context.setActivePage(pages.settings);
await stagehand.act("update preferences");
```

--------------------------------

### Clearing Stagehand Cache

Source: https://docs.stagehand.dev/best-practices/deterministic-agent

Provides methods to clear Stagehand's cache, essential when website structures change. It demonstrates using `rmSync` to remove a specific workflow cache directory and then re-initializing Stagehand to rebuild the cache.

```typescript
import { rmSync } from 'fs';

// Clear specific workflow cache
rmSync('cache/login-workflow', { recursive: true, force: true });

// Then run with fresh exploration
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  cacheDir: "cache/login-workflow" // Will rebuild cache
});
```

--------------------------------

### Monitor and Filter Sessions with Browserbase SDK

Source: https://docs.stagehand.dev/v2/configuration/observability

This snippet demonstrates how to query and monitor browser sessions using the Browserbase SDK. It shows how to filter sessions by status (e.g., 'RUNNING') and how to query sessions based on custom metadata. Dependencies include the @browserbasehq/sdk for TypeScript and the browserbase library for Python.

```TypeScript
import { Browserbase } from "@browserbasehq/sdk";

const browserbase = new Browserbase({
  apiKey: process.env.BROWSERBASE_API_KEY,
});

// List sessions with filtering
async function getFilteredSessions() {
  const sessions = await browserbase.sessions.list({
    status: 'RUNNING'
  });
  
  return sessions.map(session => ({
    id: session.id,
    status: session.status, // RUNNING, COMPLETED, ERROR, TIMED_OUT
    startedAt: session.startedAt,
    endedAt: session.endedAt,
    region: session.region,
    avgCpuUsage: session.avgCpuUsage,
    memoryUsage: session.memoryUsage,
    proxyBytes: session.proxyBytes,
    userMetadata: session.userMetadata
  }));
}

// Query sessions by metadata
async function querySessionsByMetadata(query: string) {
  const sessions = await browserbase.sessions.list({
    q: query
  });
  
  return sessions;
}
```

```Python
import os
from browserbase import Browserbase

browserbase = Browserbase(
    api_key=os.getenv("BROWSERBASE_API_KEY"),
)

def get_filtered_sessions():
    sessions = browserbase.sessions.list(status="RUNNING")
    
    return [{
        'id': session['id'],
        'status': session['status'],  # RUNNING, COMPLETED, ERROR, TIMED_OUT
        'started_at': session['startedAt'],
        'ended_at': session['endedAt'],
        'region': session['region'],
        'avg_cpu_usage': session['avgCpuUsage'],
        'memory_usage': session['memoryUsage'],
        'proxy_bytes': session['proxyBytes'],
        'user_metadata': session['userMetadata']
    } for session in sessions]

def query_sessions_by_metadata(query):
    sessions = browserbase.sessions.list(q=query)
    
    return sessions
```

--------------------------------

### Configure Local Browser for Stagehand (TypeScript)

Source: https://docs.stagehand.dev/v2/best-practices/computer-use

Initializes Stagehand for local execution, specifying the environment as 'LOCAL' and configuring browser launch options. This includes setting the viewport dimensions, which is important for Computer Use Agents that output XY-coordinates for user interactions.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "LOCAL",
  localBrowserLaunchOptions: {
    headless: false,
    viewport: {
      width: 1024,
      height: 768,
    },
  }
});

await stagehand.init();
```

--------------------------------

### Initialize Stagehand Instance

Source: https://docs.stagehand.dev/v3/references/stagehand

Instantiates and initializes the Stagehand class. This is the main entry point for using Stagehand v3, managing browser lifecycle and automation.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand(options);
await stagehand.init();
```

--------------------------------

### Poor Agent Instructions Example (TypeScript)

Source: https://docs.stagehand.dev/v2/best-practices/mcp-integrations

This TypeScript code snippet presents an example of poorly defined agent instructions. The instructions are vague and lack specific details about the agent's capabilities or how to use them, which can lead to inefficient or incorrect agent behavior.

```typescript
instructions: "You can search and save data."
```

--------------------------------

### Initialize Stagehand with TogetherAI

Source: https://docs.stagehand.dev/v3/configuration/models

This snippet shows how to initialize the Stagehand SDK using a model from TogetherAI. It assumes the TOGETHER_AI_API_KEY is set in the environment variables.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "BROWSERBASE",
  model: "togetherai/Qwen/Qwen3-235B-A22B-Instruct-2507-tput"
  // API key auto-loads from TOGETHER_AI_API_KEY - set in your .env
});

await stagehand.init();
```

--------------------------------

### Install Stagehand Dependencies (pnpm)

Source: https://docs.stagehand.dev/v2/integrations/vercel/configuration

Installs the necessary Stagehand, Browserbase SDK, Playwright, and Zod packages using pnpm. This command ensures all required libraries are available for Stagehand integration.

```bash
pnpm add @browserbasehq/stagehand @browserbasehq/sdk playwright zod
```

--------------------------------

### Invoke Deployment with Protection Bypass Header (Bash)

Source: https://docs.stagehand.dev/v2/best-practices/deployments

This snippet demonstrates how to invoke a Vercel deployment API endpoint using `curl` while providing a protection bypass secret via a custom header. It's essential for automating interactions with protected deployments. Ensure you replace `<your-32-character-secret>` and `<your-deployment>` with your actual values.

```bash
curl -X POST \
  -H "x-vercel-protection-bypass: <your-32-character-secret>" \
  https://<your-deployment>/api/run
```

--------------------------------

### Extract Single Item Price with Schema (Python)

Source: https://docs.stagehand.dev/v2/basics/extract

Illustrates extracting a single item's price using a pydantic model in Python. This approach provides structured output conforming to the defined Pydantic schema.

```python
from pydantic import BaseModel

class Extraction(BaseModel):
    price: float

item = await page.extract(
    "extract the price of the item", 
    schema=Extraction
)
```

--------------------------------

### Stagehand v3 Full Migration Example

Source: https://docs.stagehand.dev/v3/migrations/v2

A comprehensive example demonstrating the simplified initialization, navigation, action, extraction, and observation functionalities in Stagehand v3. Highlights automatic iframe support and unified configuration.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";
import { z } from 'zod/v3';

// Initialize - simplified configuration
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  apiKey: process.env.BROWSERBASE_API_KEY,
  projectId: process.env.BROWSERBASE_PROJECT_ID,
  model: "openai/gpt-5",  // Unified model configuration
  cacheDir: "./cache",      // Flexible cache directory
  domSettleTimeout: 5000    // Consistent naming
});

await stagehand.init();
const page = stagehand.context.pages()[0];  // Context API

// Navigate
await page.goto("https://example.com");

// Act - cleaner interface, automatic iframe support
await stagehand.act("click the login button", {
  timeout: 10000
  // No iframes flag needed - automatic!
});

// Extract - cleaner parameter order
const ProductSchema = z.object({
  name: z.string(),
  price: z.number(),
  inStock: z.boolean()
});

const product = await stagehand.extract(
  "extract product details",
  ProductSchema
  // Automatic iframe support, no extra flags needed
);

// Observe - simplified
const actions = await stagehand.observe("find all buttons");
// Automatic iframe support

// Get metrics
const metrics = await stagehand.metrics;
console.log('Total tokens used:',
  metrics.totalPromptTokens + metrics.totalCompletionTokens);

await stagehand.close();
```

--------------------------------

### Vercel Function Configuration (vercel.json)

Source: https://docs.stagehand.dev/v2/best-practices/deployments

Configures Vercel specific settings for the deployment, primarily setting the maximum execution duration for the 'api/run.ts' function to 60 seconds.

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "functions": {
    "api/run.ts": {
      "maxDuration": 60
    }
  }
}
```

--------------------------------

### Multi-Tool Workflow in TypeScript

Source: https://docs.stagehand.dev/v2/best-practices/mcp-integrations

Demonstrates configuring a Stagehand agent to utilize multiple MCP integrations, such as web search and database storage, for complex tasks. The agent's instructions guide strategic tool usage.

```typescript
const agent = stagehand.agent({
  integrations: [
    `https://mcp.exa.ai/mcp?exaApiKey=${process.env.EXA_API_KEY}`,
    supabaseClient
  ],
  instructions: `Use all available tools strategically: search for current info, browse websites, and store important data.`
});

await agent.execute("Research competitor pricing, compare with our site, and store the analysis");
```

--------------------------------

### Example AgentResult JSON Response

Source: https://docs.stagehand.dev/v3/references/agent

An example JSON object demonstrating a successful agent execution. It includes success status, a sequence of actions with reasoning, completion status, optional metadata, and detailed usage statistics.

```json
{
  "success": true,
  "message": "Task completed successfully",
  "actions": [
    {
      "type": "act",
      "instruction": "click the submit button",
      "reasoning": "User requested to submit the form",
      "taskCompleted": false
    },
    {
      "type": "observe",
      "instruction": "check if submission was successful",
      "taskCompleted": true
    }
  ],
  "completed": true,
  "metadata": {
    "steps_taken": 2
  },
  "usage": {
    "input_tokens": 1250,
    "output_tokens": 340,
    "reasoning_tokens": 42,
    "cached_input_tokens": 0,
    "inference_time_ms": 2500
  }
}
```

--------------------------------

### Multi Browserbase Stagehand Session Create

Source: https://docs.stagehand.dev/v2/integrations/mcp/tools

Creates a new independent Stagehand browser session with full web automation capabilities. An optional name can be provided for tracking.

```APIDOC
## multi_browserbase_stagehand_session_create

### Description
Create a new independent Stagehand browser session with full web automation capabilities.

### Method
POST

### Endpoint
/multi_browserbase_stagehand_session_create

### Parameters
#### Request Body
- **name** (string) - Optional - Human-readable name for tracking (e.g., 'login-flow', 'data-scraping').

### Request Example
```json
{
  "name": "data-scraping-session"
}
```

### Response
#### Success Response (200)
- **sessionId** (string) - The unique ID of the newly created session.

#### Response Example
```json
{
  "sessionId": "session-abc123def456"
}
```
```

--------------------------------

### Initialize Stagehand with Browserbase Environment

Source: https://docs.stagehand.dev/v2/configuration/browser

Initialize the Stagehand instance for the Browserbase environment. This setup uses default settings and requires the environment variable `env: "BROWSERBASE"` to be set. The `init()` method prepares the Stagehand instance for use.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "BROWSERBASE",
});

await stagehand.init();
```

```python
import os
from stagehand import Stagehand

stagehand = Stagehand(
    env="BROWSERBASE",
)

await stagehand.init()
```

--------------------------------

### Execute Agent Instructions (TypeScript)

Source: https://docs.stagehand.dev/v3/references/agent

Shows how to execute instructions using the `execute` method of an `AgentInstance`. Instructions can be provided as a simple string or through the `AgentExecuteOptions` interface, which allows for additional parameters like `maxSteps`, `page`, and `highlightCursor`.

```typescript
// String instruction
await agent.execute(instruction: string): Promise<AgentResult>

// With options
await agent.execute(options: AgentExecuteOptions): Promise<AgentResult>
```

```typescript
interface AgentExecuteOptions {
  instruction: string;
  maxSteps?: number;
  page?: PlaywrightPage | PuppeteerPage | PatchrightPage | Page;
  highlightCursor?: boolean;
}
```

--------------------------------

### Observe Method: TypeScript Element Check

Source: https://docs.stagehand.dev/v2/best-practices/prompting-best-practices

Demonstrates using the `observe` method in TypeScript to find actionable elements, like buttons, before attempting to interact with them using `act`. This prevents errors by verifying element existence.

```typescript
// Check for elements first
  const loginButtons = await page.observe("Find the login button");

  if (loginButtons.length > 0) {
    await page.act(loginButtons[0]);
  } else {
    console.log("No login button found");
  }
```

--------------------------------

### Retrieve All Open Pages (TypeScript)

Source: https://docs.stagehand.dev/v3/references/context

Fetches an array containing all currently open pages within the browser context. The pages are returned in the order they were created.

```typescript
context.pages(): Page[]
```

--------------------------------

### waitForLoadState

Source: https://docs.stagehand.dev/v3/references/page

Waits for the web page to reach a specified lifecycle state, such as 'load', 'domcontentloaded', or 'networkidle'.

```APIDOC
## waitForLoadState

### Description
Wait for the page to reach a specific lifecycle state.

### Method
`page.waitForLoadState(state: LoadState, timeoutMs?: number): Promise<void>`

### Parameters
#### Path Parameters
None

#### Query Parameters
None

#### Request Body
None

### Request Example
```typescript
await page.waitForLoadState('load');
await page.waitForLoadState('networkidle', 5000);
```

### Response
#### Success Response (200)
This method returns a Promise that resolves when the specified load state is reached, or rejects if the timeout is exceeded.

#### Response Example
None (resolves void on success)
```

--------------------------------

### Extract Apartment Listings with Details (TypeScript)

Source: https://docs.stagehand.dev/v3/basics/extract

Extracts all apartment listings, including their address, price, and square footage, using a Zod array of objects schema. This function relies on the `stagehand.extract` method and Zod for schema definition.

```typescript
const apartments = await stagehand.extract(
  "Extract ALL the apartment listings and their details, including address, price, and square feet.",
  z.array(
    z.object({
      address: z.string().describe("the address of the apartment"),
      price: z.string().describe("the price of the apartment"),
      square_feet: z.string().describe("the square footage of the apartment"),
    })
  )
);
```

--------------------------------

### Handle Timeout and Element Not Found Errors in Python

Source: https://docs.stagehand.dev/v2/basics/act

This snippet demonstrates how to handle timeout and element not found exceptions when interacting with web elements. It includes logic to wait for the DOM to be loaded, observe element states, and attempt alternative selectors if the primary one fails.

```python
      # Handle timeout and element not found issues
      try:
          await page.act("click the submit button", {"timeout": 30000})
      except Exception as error:
          # Check if page is fully loaded
          await page.wait_for_load_state('domcontentloaded')
          
          # Use observe to check element state
          results = await page.observe("find the submit button")
          
          if results:
              print("Element found, trying more specific instruction")
              await page.act("click the submit button at the bottom of the form")
          else:
              print("Element not found, trying alternative selector")
              await page.act("click the button with text 'Submit'")
```

--------------------------------

### Combine Navigation and Deep Locator for Iframe Interaction

Source: https://docs.stagehand.dev/v3/references/deeplocator

This example shows how to first navigate to a page and wait for network activity to cease, then use `deepLocator` to interact with an element inside an iframe. It highlights the integration of navigation steps with subsequent iframe element targeting.

```typescript
await page.goto("https://example.com");
await page.waitForLoadState("networkidle");

const iframeButton = page.deepLocator("iframe#app >> button");
await iframeButton.click();
```

--------------------------------

### Core Browser Automation Tools

Source: https://docs.stagehand.dev/integrations/mcp/tools

These endpoints allow for core browser automation tasks such as navigating, acting on elements, extracting text, observing elements, capturing screenshots, and getting the current URL.

```APIDOC
## browserbase_stagehand_navigate

### Description
Navigate to any URL in the browser.

### Method
POST

### Endpoint
/browserbase_stagehand_navigate

### Parameters
#### Request Body
- **url** (string) - Required - The URL to navigate to.

### Request Example
```json
{
  "url": "https://example.com"
}
```

### Response
#### Success Response (200)
- **status** (string) - Indicates the success of the navigation.

#### Response Example
```json
{
  "status": "navigated"
}
```
```

```APIDOC
## browserbase_stagehand_act

### Description
Perform an action on the web page using natural language.

### Method
POST

### Endpoint
/browserbase_stagehand_act

### Parameters
#### Request Body
- **action** (string) - Required - The action to perform (e.g., “click the login button”, “fill form field”).

### Request Example
```json
{
  "action": "fill the username field with 'testuser'"
}
```

### Response
#### Success Response (200)
- **status** (string) - Indicates the success of the action.

#### Response Example
```json
{
  "status": "action performed"
}
```
```

```APIDOC
## browserbase_stagehand_extract

### Description
Extract all text content from the current page (filters out CSS and JavaScript).

### Method
GET

### Endpoint
/browserbase_stagehand_extract

### Parameters
No input parameters required.

### Response
#### Success Response (200)
- **instruction** (string) - Extracted text content from the current page.

#### Response Example
```json
{
  "instruction": "This is the extracted text content."
}
```
```

```APIDOC
## browserbase_stagehand_observe

### Description
Observe and find actionable elements on the web page.

### Method
POST

### Endpoint
/browserbase_stagehand_observe

### Parameters
#### Request Body
- **instruction** (string) - Required - Specific instruction for observation (e.g., “find the login button”, “locate search form”).

### Request Example
```json
{
  "instruction": "find the search input field"
}
```

### Response
#### Success Response (200)
- **element** (object) - Details of the observed element.

#### Response Example
```json
{
  "element": {
    "selector": "#search-input",
    "text": "Search"
  }
}
```
```

```APIDOC
## browserbase_screenshot

### Description
Capture a PNG screenshot of the current page.

### Method
GET

### Endpoint
/browserbase_screenshot

### Parameters
No input parameters required.

### Response
#### Success Response (200)
- **image** (string) - Base-64 encoded PNG data.

#### Response Example
```json
{
  "image": "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII="
}
```
```

```APIDOC
## browserbase_stagehand_get_url

### Description
Get the current URL of the browser page.

### Method
GET

### Endpoint
/browserbase_stagehand_get_url

### Parameters
No input parameters required.

### Response
#### Success Response (200)
- **url** (string) - Complete URL including protocol, domain, path, and any query parameters or fragments.

#### Response Example
```json
{
  "url": "https://example.com/page?query=test#fragment"
}
```
```

--------------------------------

### Integrate Agent with External Tools (MCP/Exa)

Source: https://docs.stagehand.dev/v3/first-steps/ai-rules

Configures an AI agent to integrate with external tools, specifically using an MCP endpoint for the Exa search tool. The integration URL includes an Exa API key from environment variables, and a system prompt informs the agent about its access to the search tool. Dependencies include the 'stagehand' library and environment variables for API keys.

```typescript
const agent = stagehand.agent({
    integrations: [`https://mcp.exa.ai/mcp?exaApiKey=${process.env.EXA_API_KEY}`],
    systemPrompt: `You have access to the Exa search tool.`,
  });
```

--------------------------------

### Use Stagehand for Browser Automation (Python)

Source: https://docs.stagehand.dev/v2/first-steps/installation

Shows how to initialize Stagehand in Python, navigate to a URL, perform an action, and extract structured data using a Python dictionary schema. It requires Python 3.9+ and the asyncio library.

```python
import os
import asyncio
from stagehand import Stagehand

async def main():
    stagehand = Stagehand(
        env="BROWSERBASE",
        model_api_key=os.getenv("MODEL_API_KEY")
    )
    await stagehand.init()
    page = stagehand.page
    
    await page.goto("https://example.com")
    
    # Act on the page
    await page.act("Click the sign in button")
    
    # Extract structured data
    result = await page.extract({
        "instruction": "extract the page title",
        "schema": {
            "title": {
                "type": "string"
            }
        }
    })
    
    print(result["title"])
    await stagehand.close()

if __name__ == "__main__":
    asyncio.run(main())
```

--------------------------------

### CrewAI Task for Data Extraction

Source: https://docs.stagehand.dev/v2/integrations/crew-ai/configuration

Defines a CrewAI task to navigate to a products page, extract product names, prices, and descriptions, and format the data. This showcases the agent's ability to extract structured information.

```python
extraction_task = Task(
    description="""
    Extract product information:
    1. Go to the products page
    2. Extract all product names, prices, and descriptions
    3. Format as structured data
    """,
    agent=researcher,
)
```

--------------------------------

### Stagehand Initialization: DOM Settle Timeout Rename (TypeScript)

Source: https://docs.stagehand.dev/v3/migrations/v2

Demonstrates the renaming of the DOM settle timeout parameter from `domSettleTimeoutMs` in v2 to `domSettleTimeout` in v3 for improved consistency.

```typescript
const stagehand = new Stagehand({
  env: "LOCAL",
  domSettleTimeoutMs: 5000
});
```

```typescript
const stagehand = new Stagehand({
  env: "LOCAL",
  domSettleTimeout: 5000
});
```

--------------------------------

### Running External Benchmarks with Stagehand CLI

Source: https://docs.stagehand.dev/v2/configuration/evals

Demonstrates how to run various industry-standard benchmarks using the Stagehand CLI. Supports filtering by difficulty, category, level, and source. Dependencies include the Stagehand CLI installation. Inputs are benchmark names and optional filter flags. Outputs are benchmark results.

```bash
# WebBench with filters
evals run benchmark:webbench -l 10 -f difficulty=easy -f category=READ

# GAIA benchmark
evals run b:gaia -s 100 -l 25 -f level=1

# WebVoyager
evals run b:webvoyager -l 50

# OnlineMind2Web
evals run b:onlineMind2Web

# OSWorld
evals run b:osworld -f source=Mind2Web
```

--------------------------------

### Optimize DOM Processing - TypeScript

Source: https://docs.stagehand.dev/v2/best-practices/speed-optimization

Improves Stagehand's DOM processing speed by removing or hiding performance-intensive elements like videos and complex animations before Stagehand performs its operations. This reduces the complexity of the DOM that Stagehand needs to parse.

```typescript
await page.evaluate(() => {
  // Remove video elements
  document.querySelectorAll('video, iframe').forEach(el => el.remove());
  
  // Hide complex animations
  document.querySelectorAll('[style*="animation"]').forEach(el => {
    (el as HTMLElement).style.animation = 'none';
  });
});

// Then perform Stagehand operations
await page.act("Click the submit button");
```

--------------------------------

### TypeScript: Multi-tool Workflow with MCP (Search, Browse, Store)

Source: https://docs.stagehand.dev/v3/best-practices/mcp-integrations

Demonstrates a Stagehand agent configured to use multiple MCP tools simultaneously, including web search, browser automation, and data storage. This enables complex workflows requiring strategic tool utilization.

```typescript
const agent = stagehand.agent({
  integrations: [
    `https://mcp.exa.ai/mcp?exaApiKey=${process.env.EXA_API_KEY}`,
    supabaseClient
  ],
  systemPrompt: `Use all available tools strategically: search for current info, browse websites, and store important data.`
});

await agent.execute("Research competitor pricing, compare with our site, and store the analysis");
```

--------------------------------

### Stagehand Element Selection and Iteration

Source: https://docs.stagehand.dev/v3/references/locator

Demonstrates how to count elements, click specific elements (first, nth), and iterate through a collection of elements using Stagehand locators.

```typescript
// Count elements
const buttons = page.locator("button");
const count = await buttons.count();
console.log(`Found ${count} buttons`);

// Click the first button
await buttons.first().click();

// Click the third button
await buttons.nth(2).click();

// Iterate with nth
for (let i = 0; i < count; i++) {
  const button = buttons.nth(i);
  const text = await button.innerText();
  console.log(`Button ${i}: ${text}`);
}
```

--------------------------------

### List and Query Browserbase Sessions with Filtering

Source: https://docs.stagehand.dev/configuration/observability

Utilizes the Browserbase SDK to list sessions, with options for filtering by status and querying by metadata. The `getFilteredSessions` function returns session details for sessions with a 'RUNNING' status. The `querySessionsByMetadata` function allows for more general searches using a query string. Requires BROWSERBASE_API_KEY to be set in environment variables.

```typescript
import { Browserbase } from "@browserbasehq/sdk";

const browserbase = new Browserbase({
  apiKey: process.env.BROWSERBASE_API_KEY,
});

// List sessions with filtering
async function getFilteredSessions() {
  const sessions = await browserbase.sessions.list({
    status: 'RUNNING'
  });
  
  return sessions.map(session => ({
    id: session.id,
    status: session.status, // RUNNING, COMPLETED, ERROR, TIMED_OUT
    startedAt: session.startedAt,
    endedAt: session.endedAt,
    region: session.region,
    avgCpuUsage: session.avgCpuUsage,
    memoryUsage: session.memoryUsage,
    proxyBytes: session.proxyBytes,
    userMetadata: session.userMetadata
  }));
}

// Query sessions by metadata
async function querySessionsByMetadata(query: string) {
  const sessions = await browserbase.sessions.list({
    q: query
  });
  
  return sessions;
}

```

--------------------------------

### Advanced Stagehand Configuration with Fingerprinting and User Metadata (TypeScript)

Source: https://docs.stagehand.dev/v2/configuration/browser

Demonstrates advanced Stagehand configuration, including session timeouts, keep-alive options, detailed browser fingerprinting, and user metadata for session tracking. This example also includes settings for ad blocking, captcha solving, and recording sessions. It requires API key and project ID from environment variables.

```typescript
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  apiKey: process.env.BROWSERBASE_API_KEY,
  projectId: process.env.BROWSERBASE_PROJECT_ID,
  browserbaseSessionCreateParams: {
    projectId: process.env.BROWSERBASE_PROJECT_ID!,
    proxies: true,
    region: "us-west-2",
    timeout: 3600, // 1 hour session timeout
    keepAlive: true, // Available on Startup plan
    browserSettings: {
      advancedStealth: false, // this is a Scale Plan feature - reach out to support@browserbase.com to enable
      blockAds: true,
      solveCaptchas: true,
      recordSession: false,
      viewport: {
        width: 1920,
        height: 1080,
      },
      fingerprint: {
        browsers: ["chrome", "edge"],
        devices: ["desktop"],
        operatingSystems: ["windows", "macos"],
        locales: ["en-US", "en-GB"],
        httpVersion: 2,
      },
    },
    userMetadata: {
      userId: "automation-user-123",
      environment: "production",
    },
  },
});
```

--------------------------------

### Configure Stagehand Agent with Google Model

Source: https://docs.stagehand.dev/best-practices/computer-use

Sets up a Stagehand agent to use a specific Google Computer Use model. It enables the `cua` (Computer Use Agent) functionality and specifies the model name. The Google API key is automatically loaded from the `.env` file if `GOOGLE_GENERATIVE_AI_API_KEY` is set.

```typescript
const agent = stagehand.agent({
    cua: true,
    model: "google/gemini-2.5-computer-use-preview-10-2025",
    // GOOGLE_GENERATIVE_AI_API_KEY is auto-loaded - set in your .env
});

```

--------------------------------

### Locator SelectOption Method Signature in TypeScript

Source: https://docs.stagehand.dev/v3/references/locator

Outlines the `selectOption()` method for selecting options in a `<select>` element. It accepts a single option value or an array for multi-select elements and returns a promise resolving to the selected values.

```typescript
await locator.selectOption(values: string | string[]): Promise<string[]>
```

--------------------------------

### Initialize Stagehand for Browserbase Environment

Source: https://docs.stagehand.dev/v3/best-practices/computer-use

Initializes the Stagehand agent for use with the Browserbase environment. This includes setting the environment type, selecting a model, and configuring browser settings such as ad blocking and viewport dimensions. The browser dimensions are critical for agents that rely on screen coordinates for interactions.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
	env: "BROWSERBASE",
    model: "google/gemini-2.5-flash",
  
    browserbaseSessionCreateParams: {
      projectId: process.env.BROWSERBASE_PROJECT_ID!,
      browserSettings: {
		blockAds: true,
        viewport: {
          width: 1288,
          height: 711,
        },
      },
  	},
});

await stagehand.init();
```

--------------------------------

### Fetching Response Body as Text

Source: https://docs.stagehand.dev/v3/references/response

Asynchronously fetches the response body and decodes it as UTF-8 text. Stagehand manages the timing for body availability.

```typescript
await response.text(): Promise<string>
```

--------------------------------

### Stagehand Performance Comparison: With Auto-Caching (First Run)

Source: https://docs.stagehand.dev/best-practices/deterministic-agent

Shows the performance of the first execution of a Stagehand agent when auto-caching is enabled. The first run incurs the exploration cost, similar to no caching, but its results are stored for future use.

```javascript
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  cacheDir: "cache/workflow"
});

const result = await agent.execute({
  instruction: "Complete workflow",
  maxSteps: 10
});

// First run: ~20-30 seconds, ~50,000 tokens (cached for next time)
```

--------------------------------

### Define and Use a Custom Tool for Weather Data (TypeScript)

Source: https://docs.stagehand.dev/basics/agent

This snippet illustrates defining a custom tool named 'getWeather' using the 'ai' SDK's 'tool' helper. It includes input schema validation with Zod and an asynchronous execution function to fetch weather data. The tool is then integrated into a Stagehand agent, which uses it to answer a user's query. Dependencies: 'ai', 'zod/v3'.

```typescript
import { tool } from "ai";
import { z } from "zod/v3";

const agent = stagehand.agent({
  model: "openai/gpt-5",
  tools: {
    getWeather: tool({
      description: 'Get the current weather in a location',
      inputSchema: z.object({
        location: z.string().describe('The location to get weather for'),
      }),
      execute: async ({ location }) => {
        // Your custom logic here
        const weather = await fetchWeatherAPI(location);
        return {
          location,
          temperature: weather.temp,
          conditions: weather.conditions,
        };
      },
    }),
  },
  systemPrompt: 'You are a helpful assistant with access to weather data.',
});

await agent.execute("What's the weather in San Francisco and should I bring an umbrella?");
```

--------------------------------

### More Flexible Schema Definition (TypeScript)

Source: https://docs.stagehand.dev/v2/basics/extract

Defines a schema with optional fields and flexible types to handle potential variations in data, reducing schema validation errors and type mismatches. Uses `z.optional()` and `z.string()` for more robust data handling.

```typescript
const schema = z.object({
  price: z.string().describe("price including currency symbol, e.g., '$19.99'"),
  availability: z.string().optional().describe("stock status if available"),
  rating: z.number().optional()
});
```

--------------------------------

### Browserbase Stagehand Get URL

Source: https://docs.stagehand.dev/v2/integrations/mcp/tools

Retrieves the current URL of the active browser page.

```APIDOC
## browserbase_stagehand_get_url

### Description
Get the current URL of the browser page.

### Method
POST

### Endpoint
/browserbase_stagehand_get_url

### Parameters
(No input parameters required)

### Request Example
```json
{
  "message": "get current url"
}
```

### Response
#### Success Response (200)
- **url** (string) - Complete URL including protocol, domain, path, and any query parameters or fragments

#### Response Example
```json
{
  "url": "https://example.com/page?id=123#section"
}
```
```

--------------------------------

### Example LLM Inference Summary File Structure

Source: https://docs.stagehand.dev/configuration/logging

Shows the structure of a summary file that aggregates LLM calls with metrics such as timestamps, input/output files, token counts, and inference time.

```json
{
  "act_summary": [
    {
      "act_inference_type": "act",
      "timestamp": "20250127_123456",
      "LLM_input_file": "20250127_123456_act_call.txt",
      "LLM_output_file": "20250127_123456_act_response.txt",
      "prompt_tokens": 3451,
      "completion_tokens": 45,
      "inference_time_ms": 951
    },
    {
      "act_inference_type": "act",
      "timestamp": "20250127_123501",
      "LLM_input_file": "20250127_123501_act_call.txt",
      "LLM_output_file": "20250127_123501_act_response.txt",
      "prompt_tokens": 2890,
      "completion_tokens": 38,
      "inference_time_ms": 823
    }
  ]
}

```

--------------------------------

### Perform Actions with Stagehand (TypeScript)

Source: https://docs.stagehand.dev/v3/first-steps/ai-rules

Executes atomic, specific instructions on the current active page or a targeted page using the Stagehand framework. Input is a string instruction and an optional page object. Output is the result of the action.

```typescript
// Act on the current active page
await stagehand.act("click the sign in button");

// Act on a specific page (when you need to target a page that isn't currently active)
await stagehand.act("click the sign in button", { page: page2 });
```

--------------------------------

### Extract List of Apartments with Schema (TypeScript)

Source: https://docs.stagehand.dev/v2/basics/extract

Demonstrates extracting a list of apartment listings, including their details, using a zod schema in TypeScript. The output is structured as an array of objects.

```typescript
import { z } from 'zod/v3';

const apartments = await page.extract({
    instruction:
      "Extract ALL the apartment listings and their details, including address, price, and square feet.",
    schema: z.object({
      list_of_apartments: z.array(
        z.object({
          address: z.string(),
          price: z.string(),
          square_feet: z.string(),
        }),
      ),
    })
  })

  console.log("the apartment list is: ", apartments);
```

--------------------------------

### Execute Agent Tasks (TypeScript)

Source: https://docs.stagehand.dev/v2/first-steps/ai-rules

Shows how to execute tasks using a Stagehand agent. Includes examples for simple natural language instructions and complex multi-step tasks with options like maximum steps and automatic screenshots.

```typescript
// Simple task
const result = await agent.execute("Extract the title from this webpage");

// Complex multi-step task
const result = await agent.execute({
    instruction: "Apply for the first engineer position with mock data",
    maxSteps: 20,
    autoScreenshot: true
  });
```

--------------------------------

### Advanced StagehandTool Configuration

Source: https://docs.stagehand.dev/v2/integrations/crew-ai/configuration

Demonstrates advanced configuration options for the StagehandTool, including DOM settlement timeout, headless mode, self-healing, CAPTCHA handling, and logging verbosity. These settings allow for fine-tuning the browser automation behavior.

```python
stagehand_tool = StagehandTool(
    api_key=browserbase_api_key,
    project_id=browserbase_project_id, 
    model_api_key=model_api_key,
    model_name=AvailableModel.CLAUDE_3_7_SONNET_LATEST,
    dom_settle_timeout_ms=5000,  # Wait longer for DOM to settle
    headless=True,  # Run browser in headless mode
    self_heal=True,  # Attempt to recover from errors
    wait_for_captcha_solves=True,  # Wait for CAPTCHA solving
    verbose=1,  # Control logging verbosity (0-3)
)
```

--------------------------------

### Run Python Script (Shell)

Source: https://docs.stagehand.dev/integrations/crew-ai/configuration

Executes a Python script that contains the CrewAI agent and task definitions. This command assumes the script is saved with a `.py` extension.

```bash
python your_crew_script.py
```

--------------------------------

### Install CrewAI and Stagehand Dependencies

Source: https://docs.stagehand.dev/v2/integrations/crew-ai/configuration

Installs the necessary Python packages for CrewAI and Stagehand integration. These libraries enable the creation of intelligent agents for web automation.

```bash
pip install stagehand-py crewai crewai-tools
```

--------------------------------

### Advanced StagehandTool Configuration (Python)

Source: https://docs.stagehand.dev/integrations/crew-ai/configuration

Illustrates customizing the StagehandTool with advanced parameters like DOM settlement timeout, headless mode, self-healing capabilities, CAPTCHA handling, and verbosity levels. This allows for fine-tuning the browser automation behavior.

```python
stagehand_tool = StagehandTool(
    api_key=browserbase_api_key,
    project_id=browserbase_project_id,
    model_api_key=model_api_key,
    model_name=AvailableModel.CLAUDE_3_7_SONNET_LATEST,
    dom_settle_timeout_ms=5000,  # Wait longer for DOM to settle
    headless=True,  # Run browser in headless mode
    self_heal=True,  # Attempt to recover from errors
    wait_for_captcha_solves=True,  # Wait for CAPTCHA solving
    verbose=1,  # Control logging verbosity (0-3)
)
```

--------------------------------

### Replay Agent Actions to Stagehand Script (TypeScript)

Source: https://docs.stagehand.dev/v2/best-practices/build-agent

Generates a replayable Stagehand script from an agent's execution history. This function iterates through agent actions (like 'act', 'extract', 'goto') and translates them into Stagehand commands, saving the output to 'replay.ts' and formatting it with Prettier. It utilizes Node.js 'child_process' and 'fs/promises'.

```typescript
import { AgentAction, AgentResult } from "@browserbasehq/stagehand";
import { exec } from "child_process";
import fs from "fs/promises";

export async function replay(result: AgentResult) {
  const history = result.actions;
  const replay = history
    .map((action: AgentAction) => {
      switch (action.type) {
        case "act":
          if (!action.playwrightArguments) {
            throw new Error("No playwright arguments provided");
          }
          return `await page.act(${JSON.stringify(
            action.playwrightArguments
          )})`;
        case "extract":
          return `await page.extract("${action.parameters}")`;
        case "goto":
          return `await page.goto("${action.parameters}")`;
        case "wait":
          return `await page.waitForTimeout(${parseInt(
            action.parameters as string
          )})`;
        case "navback":
          return `await page.goBack()`;
        case "refresh":
          return `await page.reload()`;
        case "close":
          return `await stagehand.close()`;
        default:
          return `await stagehand.oops()`;
      }
    })
    .join("\n");

  console.log("Replay:");
  const boilerplate = `
  import { Page, BrowserContext, Stagehand } from "@browserbasehq/stagehand";

  export async function main(stagehand: Stagehand) {
      const page = stagehand.page
  	${replay}
  }
    `;
  await fs.writeFile("replay.ts", boilerplate);

  // Format the replay file with prettier
  await new Promise((resolve, reject) => {
    exec(
      "npx prettier --write replay.ts",
      (error: any, stdout: any, stderr: any) => {
        if (error) {
          console.error(`Error formatting replay.ts: ${error}`);
          reject(error);
          return;
        }
        resolve(stdout);
      }
    );
  });
}
```

--------------------------------

### Stagehand Core Functionalities (TypeScript)

Source: https://docs.stagehand.dev/v3/first-steps/introduction

Demonstrates the four main primitives of Stagehand: Act for natural language actions, Extract for structured data retrieval, Observe for discovering page actions, and Agent for autonomous workflow automation. Requires the 'stagehand' library and 'zod' for schema validation.

```typescript
import { z } from "zod";

// Act - Execute natural language actions
await stagehand.act("click the login button");

// Extract - Pull structured data
const price = await stagehand.extract(
  "extract the price",
  z.number()
);

// Observe - Discover available actions
const actions = await stagehand.observe("find submit buttons");

// Agent - Automate entire workflows
const agent = stagehand.agent({
  cua: true,
  model: "google/gemini-2.5-computer-use-preview-10-2025",
});
await agent.execute("apply for this job");

```

--------------------------------

### Install Amazon Bedrock SDK for Stagehand

Source: https://docs.stagehand.dev/configuration/models

Installs the necessary Vercel AI SDK package for Amazon Bedrock. This is a prerequisite for using Amazon Bedrock models with Stagehand.

```bash
npm install @ai-sdk/amazon-bedrock

```

--------------------------------

### Evaluating JavaScript in Stagehand

Source: https://docs.stagehand.dev/v3/references/page

Illustrates how to execute JavaScript code within the browser context using `page.evaluate()`. This includes evaluating simple expressions to get page properties and executing asynchronous functions to fetch data.

```typescript
// Execute JavaScript expression
const pageHeight = await page.evaluate("document.body.scrollHeight");
console.log("Page height:", pageHeight);

// Execute function with arguments
const result = await page.evaluate((selector) => {
  const element = document.querySelector(selector);
  return element ? element.textContent : null;
}, "h1");
console.log("H1 text:", result);

// Async function evaluation
const data = await page.evaluate(async () => {
  const response = await fetch("/api/data");
  return response.json();
});
```

--------------------------------

### Extract Contact Us Page Link (TypeScript)

Source: https://docs.stagehand.dev/v3/basics/extract

Extracts the URL for the 'contact us' page. It uses `z.string().url()` to ensure the extracted value is a valid URL. This example demonstrates extracting single string values, specifically URLs.

```typescript
const contactLink = await stagehand.extract(
  "extract the link to the 'contact us' page",
  z.string().url() // note the usage of z.string().url() for URL validation
);

console.log("the link to the contact us page is: ", contactLink);
```

--------------------------------

### Browserbase Screenshot

Source: https://docs.stagehand.dev/v2/integrations/mcp/tools

Captures a PNG screenshot of the current web page. The output is a Base-64 encoded string.

```APIDOC
## browserbase_screenshot

### Description
Capture a PNG screenshot of the current page.

### Method
POST

### Endpoint
/browserbase_screenshot

### Parameters
(No input parameters required)

### Request Example
```json
{
  "message": "take screenshot"
}
```

### Response
#### Success Response (200)
- **image** (string) - Base-64 encoded PNG data

#### Response Example
```json
{
  "image": "iVBORw0KGgoAAAANSUhEUgAA..."
}
```
```

--------------------------------

### Invoke API with Protection Bypass Header (Bash)

Source: https://docs.stagehand.dev/v3/best-practices/deployments

This snippet demonstrates how to invoke a Vercel API endpoint with a custom protection bypass header. It requires a 32-character secret generated separately. The input is a POST request, and the output is the API's response.

```bash
curl -X POST \
  -H "x-vercel-protection-bypass: <your-32-character-secret>" \
  https://<your-deployment>/api/run
```

--------------------------------

### Wait for Page Load State in TypeScript

Source: https://docs.stagehand.dev/v3/references/page

Waits for the page to reach a specific lifecycle state like 'load', 'domcontentloaded', or 'networkidle'. It accepts an optional timeout in milliseconds, defaulting to 15000ms. This is crucial for ensuring page elements are ready before interaction.

```typescript
await page.waitForLoadState(state: LoadState, timeoutMs?: number): Promise<void>
```

--------------------------------

### Configure Browserbase Session for Stagehand (Python)

Source: https://docs.stagehand.dev/v2/best-practices/computer-use

Initializes Stagehand in Python with Browserbase environment settings, including API key, project ID, and specific browser dimensions. This setup is essential for Computer Use Agents that rely on viewport dimensions for precise screen interactions.

```python
import os
from stagehand import Stagehand, StagehandConfig

stagehand = Stagehand(StagehandConfig(
	env="BROWSERBASE",
	api_key=os.getenv("BROWSERBASE_API_KEY"),  # API key for authentication
	project_id=os.getenv("BROWSERBASE_PROJECT_ID"),  # Project identifier
	
browserbase_session_create_params={
		"projectId": os.getenv("BROWSERBASE_PROJECT_ID"),
		"browserSettings": {
			"blockAds": True,
			"viewport": {
				"width": 1024,
				"height": 768,
			},
		},
	},
))

await stagehand.init()
```

--------------------------------

### Break Down Large Extractions with Stagehand

Source: https://docs.stagehand.dev/v3/basics/extract

Addresses performance issues in Stagehand by breaking down large data extraction tasks into smaller, manageable chunks. This involves iterating through pages, performing extraction on each page individually, and accumulating the results. It also shows how to set a `timeoutMs` for individual extraction calls to prevent timeouts on complex pages.

```typescript
// Instead of extracting everything at once
const allData = [];
const pageNumbers = [1, 2, 3, 4, 5];

for (const pageNum of pageNumbers) {
  await stagehand.act(`navigate to page ${pageNum}`);

  const pageData = await stagehand.extract(
    "extract product data from the current page only",
    z.array(z.object({
      name: z.string(),
      price: z.number()
    })),
    { timeout: 60000 } // 60 second timeout
  );

  allData.push(...pageData);
}
```

--------------------------------

### Stagehand Initialization Result

Source: https://docs.stagehand.dev/configuration/browser

The result of calling `stagehand.init()`, which provides configuration details about the initialized session. This includes a debug URL for live inspection, a session URL for replay, and the unique session ID.

```javascript
const result = await stagehand.init();
console.log(result);
```

--------------------------------

### Extract URL/Link with Context (Python)

Source: https://docs.stagehand.dev/v2/basics/extract

Extracts a URL or link from a webpage using Pydantic's `HttpUrl` type in Python. This ensures that the extracted data conforms to the URL format, suitable for web addresses and image links.

```python
from pydantic import BaseModel, HttpUrl

class Extraction(BaseModel):
 link: HttpUrl # note the usage of HttpUrl here

extraction = await page.extract(
    "extract the link to the 'contact us' page", 
    schema=Extraction
)

print("the link to the contact us page is: ", extraction.link)

```

--------------------------------

### Configure Stagehand with Amazon Bedrock Client

Source: https://docs.stagehand.dev/configuration/models

This code sets up the Amazon Bedrock provider and creates an `AISdkClient` instance, which is then passed to Stagehand. Ensure you replace placeholder credentials with your actual AWS keys.

```typescript
import { createAmazonBedrock } from '@ai-sdk/amazon-bedrock';
import { AISdkClient } from '@browserbasehq/stagehand';

const bedrockProvider = createAmazonBedrock({
  region: 'us-east-1',
  accessKeyId: 'xxxxxxxxx',
  secretAccessKey: 'xxxxxxxxx',
  sessionToken: 'xxxxxxxxx',
});

const bedrockClient = new AISdkClient({
  model: bedrockProvider("amazon/nova-pro-latest"),
});

const stagehand = new Stagehand({
  env: "BROWSERBASE",
  llmClient: bedrockClient
});

await stagehand.init();

```

--------------------------------

### Budget Controls with BudgetGuard

Source: https://docs.stagehand.dev/v2/best-practices/cost-optimization

Implements a budget control mechanism to prevent exceeding spending limits. The BudgetGuard class tracks daily spending against a maximum daily budget, throwing an error if the estimated cost of an action would exceed the limit. This is useful for managing operational costs.

```typescript
class BudgetGuard {
    private dailySpend = 0;
    private maxDailyBudget: number;
    
    constructor(maxDailyBudget: number = 25) {
      this.maxDailyBudget = maxDailyBudget;
    }
    
    checkBudget(estimatedCost: number): void {
      if (this.dailySpend + estimatedCost > this.maxDailyBudget) {
        throw new Error(`Daily budget exceeded: $${this.maxDailyBudget}`);
      }
      this.dailySpend += estimatedCost;
    }
  }
```

```python
class BudgetGuard:
    def __init__(self, max_daily_budget: float = 25.0):
        self.daily_spend = 0
        self.max_daily_budget = max_daily_budget
    
    def check_budget(self, estimated_cost: float) -> None:
        if self.daily_spend + estimated_cost > self.max_daily_budget:
            raise Exception(f"Daily budget exceeded: ${self.max_daily_budget}")
        self.daily_spend += estimated_cost
```

--------------------------------

### Basic Iframe Traversal with Stagehand

Source: https://docs.stagehand.dev/v3/references/deeplocator

Initializes Stagehand and demonstrates traversing into a single iframe to click a button and fill an input field using `deepLocator`. Requires Browserbase environment variables for initialization.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

// Initialize with Browserbase (API key and project ID from environment variables)
// Set BROWSERBASE_API_KEY and BROWSERBASE_PROJECT_ID in your environment
const stagehand = new Stagehand({ env: "BROWSERBASE" });
await stagehand.init();
const page = stagehand.context.pages()[0];

await page.goto("https://example.com");

// Click button inside iframe
const button = page.deepLocator("iframe#widget >> button.submit");
await button.click();

// Fill input in nested iframe
const input = page.deepLocator("iframe#outer >> iframe#inner >> input#email");
await input.fill("user@example.com");

await stagehand.close();
```

--------------------------------

### Stagehand Act Method: Sensitive Data Protection

Source: https://docs.stagehand.dev/v3/best-practices/prompting-best-practices

Protect sensitive data by using variables within `act()` prompts. This prevents sensitive information from appearing in logs. Sensitive data can be passed via the `variables` option.

```typescript
// Use variables for sensitive data
await stagehand.act("type %username% into the email field", {
  variables: { username: "user@example.com" }
});

await stagehand.act("type %password% into the password field", {
  variables: { password: process.env.USER_PASSWORD }
});
```

--------------------------------

### Monitor Token Usage and Estimate Cost - TypeScript

Source: https://docs.stagehand.dev/v3/best-practices/cost-optimization

Retrieves and logs Stagehand's token usage metrics, including total prompt and completion tokens. It then estimates the current operational cost based on a fixed cost per token. This snippet is useful for tracking LLM expenses.

```typescript
// Monitor token usage
const metrics = await stagehand.metrics;
console.log(`Total tokens: ${metrics.totalPromptTokens + metrics.totalCompletionTokens}`);
console.log(`Estimated cost: $${(metrics.totalPromptTokens + metrics.totalCompletionTokens) * 0.00001}`);
```

--------------------------------

### Use Environment Variables for Sensitive Information in Bash

Source: https://docs.stagehand.dev/v3/best-practices/mcp-integrations

This example demonstrates the use of a `.env` file to manage sensitive information like API keys and database URLs using environment variables. This is a best practice for securing credentials and configuring applications, as shown in the provided bash snippet.

```bash
# .env file
SEARCH_API_KEY=your_search_service_key
MCP_SERVICE_API_KEY=your_mcp_service_key
OPENAI_API_KEY=your_openai_key
DATABASE_URL=your_database_url
DATABASE_API_KEY=your_database_key
```

--------------------------------

### Stagehand Migration Example

Source: https://docs.stagehand.dev/v3/migrations/v2

Provides a side-by-side comparison of Stagehand v2 and v3 for a complete migration example, highlighting key differences in initialization, navigation, action, extraction, and observation.

```APIDOC
## Complete Migration Example

### Description
This example demonstrates a full migration from Stagehand v2 to Stagehand v3, illustrating changes in configuration, API usage, and overall syntax.

### Method
Not applicable (Code Example)

### Endpoint
Not applicable (Code Example)

### Parameters
(Not applicable for this code example)

### Request Example
(See the provided markdown tabs for Stagehand v2 and v3 examples)

### Response
#### Success Response (200)
(Response details depend on the operations performed)

#### Response Example
(Example responses will vary based on the executed actions)
```

--------------------------------

### Run Stagehand Evals

Source: https://docs.stagehand.dev/v3/basics/evals

Commands to run pre-defined evaluations in Stagehand. These commands trigger specific evaluation suites for different projects like WebVoyager, OnlineMind2Web, and OSWorld, with options for specifying run limits or filtering sources.

```bash
evals run b:webvoyager -l 50

evals run b:onlineMind2Web

evals run b:osworld -f source=Mind2Web
```

--------------------------------

### Browserbase Screenshot

Source: https://docs.stagehand.dev/v3/integrations/mcp/tools

Captures a PNG screenshot of the current state of the web page. The output is a base-64 encoded image string.

```APIDOC
## browserbase_screenshot

### Description
Capture a PNG screenshot of the current page.

### Method
GET

### Endpoint
/browserbase_screenshot

### Parameters
No input parameters required.

### Request Example
```
GET /browserbase_screenshot
```

### Response
#### Success Response (200)
- **image** (string) - Base-64 encoded PNG data of the screenshot.

#### Response Example
```json
{
  "image": "iVBORw0KGgoAAAANSUhEUgAA..."
}
```
```

--------------------------------

### Example AgentResult JSON Response

Source: https://docs.stagehand.dev/v2/references/agent

Provides a concrete example of an AgentResult in JSON format. This demonstrates how the interface properties are populated for a successful task execution, including sample actions, metadata, and usage statistics.

```json
{
  "success": true,
  "message": "Task completed successfully",
  "actions": [
    {
      "action": "click",
      "selector": "button.primary",
      "text": "Submit"
    }
  ],
  "completed": true,
  "metadata": {
    "execution_time": 1000
  },
  "usage": {
    "input_tokens": 100,
    "output_tokens": 50,
    "reasoning_tokens": 12,
    "cached_input_tokens": 0,
    "inference_time_ms": 100
  }
}
```

--------------------------------

### Configure Model and Timeout with act()

Source: https://docs.stagehand.dev/v3/basics/act

This snippet illustrates advanced configuration options for the stagehand.act() function, specifically showing how to specify a custom model (e.g., 'google/gemini-2.5-flash') and set a timeout for the action.

```typescript
// Custom model configuration
await stagehand.act("choose 'Peach' from the favorite color dropdown", {
  model: {
    modelName: "google/gemini-2.5-flash",
    apiKey: process.env.GEMINI_API_KEY
  },
  timeout: 10000
});
```

--------------------------------

### Install Google AI SDK for Stagehand

Source: https://docs.stagehand.dev/configuration/models

Installs the Vercel AI SDK package for Google. This is required to integrate Google models, including Gemini, with Stagehand.

```bash
npm install @ai-sdk/google

```

--------------------------------

### Optimize DOM Processing - Python

Source: https://docs.stagehand.dev/v2/best-practices/speed-optimization

Improves Stagehand's DOM processing speed by removing or hiding performance-intensive elements like videos and complex animations before Stagehand performs its operations. This reduces the complexity of the DOM that Stagehand needs to parse.

```python
await page.evaluate("""
() => {
  // Remove video elements
  document.querySelectorAll('video, iframe').forEach(el => el.remove());
  
  // Hide complex animations
  document.querySelectorAll('[style*="animation"]').forEach(el => {
    el.style.animation = 'none';
  });
}
""")

# Then perform Stagehand operations
await page.act("Click the submit button")
```

--------------------------------

### Extract Primitive Value with Zod Schema (TypeScript)

Source: https://docs.stagehand.dev/v3/basics/extract

This example demonstrates extracting a single primitive value, like a number or a string, from a webpage using `extract()` with a corresponding Zod schema. It shows how to extract a price as a number or a URL as a string.

```typescript
const price = await stagehand.extract(
  "extract the price",
  z.number()
);
```

```typescript
const url = await stagehand.extract(
  "extract the contact page link",
  z.string().url()
);
```

--------------------------------

### Screenshot Resources

Source: https://docs.stagehand.dev/integrations/mcp/tools

Access screenshot resources using URI-based access.

```APIDOC
## Screenshot Resource Access

### Description
Provides access to screenshot resources via a specific URI scheme.

### Method
GET

### Endpoint
screenshot://[screenshot-name-of-the-screenshot]

### Parameters
#### Path Parameters
- **screenshot-name-of-the-screenshot** (string) - Required - The name of the screenshot resource to access.

### Response
#### Success Response (200)
- **image** (binary) - The PNG image data of the screenshot.

### Example Usage
```
// Example URI to access a screenshot
screenshot://my-screenshot-123
```
```

--------------------------------

### Optimize Browser Sessions in TypeScript and Python

Source: https://docs.stagehand.dev/v2/best-practices/cost-optimization

Reuse browser sessions and set appropriate timeouts to optimize infrastructure costs. This code configures the Stagehand client with `browserbaseSessionCreateParams` to adjust session timeouts and keep-alive settings.

```TypeScript
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  browserbaseSessionCreateParams: {
    timeout: 1800, // 30 minutes instead of default 1 hour
    keepAlive: true, // Keep session alive between tasks
  }
});
```

```Python
stagehand = Stagehand(
    env="BROWSERBASE",
    browserbase_session_create_params={
        "timeout": 1800,  # 30 minutes instead of default 1 hour
        "keep_alive": True,  # Keep session alive between tasks
    }
)
```

--------------------------------

### Integrate MCP for External APIs

Source: https://docs.stagehand.dev/v3/basics/agent

Enhance agents with MCP integrations to access external APIs and data sources. This example shows how to integrate with Exa AI for web search capabilities. Ensure you have the necessary API keys set as environment variables.

```typescript
const agent = stagehand.agent({
    cua: true,
    model: {
        modelName: "openai/computer-use-preview",
        apiKey: process.env.OPENAI_API_KEY
    },
    integrations: [
      `https://mcp.exa.ai/mcp?exaApiKey=${process.env.EXA_API_KEY}`,
    ],
    systemPrompt: `You have access to web search through Exa. Use it to find current information before browsing.`
});

await agent.execute("Search for the best headphones of 2025 and go through checkout for the top recommendation");
```

--------------------------------

### Configure Local Browserbase MCP Server with STDIO (JSON)

Source: https://docs.stagehand.dev/v2/integrations/mcp/setup

This JSON configuration is for running the locally built Browserbase MCP Server using the STDIO transport method. It specifies the Node.js command, the path to the CLI script, and necessary environment variables.

```json
{
  "mcpServers": {
    "browserbase": {
      "command": "node",
      "args": ["/path/to/mcp-server-browserbase/cli.js"],
      "env": {
        "BROWSERBASE_API_KEY": "your_api_key",
        "BROWSERBASE_PROJECT_ID": "your_project_id",
        "GEMINI_API_KEY": "your_gemini_api_key"
      }
    }
  }
}
```

--------------------------------

### Schema-less Extraction with Stagehand

Source: https://docs.stagehand.dev/v3/references/extract

This snippet demonstrates two types of schema-less extraction using Stagehand. The first example extracts just the page title as a string. The second example extracts the raw text content of the entire page. Both use `stagehand.extract` without a Zod schema, returning results in a structured format.

```typescript
// String only extraction
const title = await stagehand.extract("get the page title");
// Returns: { extraction: "Page Title" }

// Raw page content
const content = await stagehand.extract();
// Returns: { pageText: "Accessibility Tree: ..." }
```

--------------------------------

### Install Dependencies for CrewAI and Stagehand

Source: https://docs.stagehand.dev/v3/integrations/crew-ai/configuration

Installs the necessary Python packages: stagehand, crewai, and crewai-tools. These are the core libraries required for building and running the agents.

```bash
pip install stagehand crewai crewai-tools
```

--------------------------------

### JSON Examples of Log Entries

Source: https://docs.stagehand.dev/v3/configuration/logging

Illustrates log entries in JSON format for various scenarios. These examples show successful actions with execution time, LLM inferences with token counts, and error logs with details like missing elements. They demonstrate the use of the 'auxiliary' field for specific context.

```json
{
  "category": "action",
  "message": "act completed successfully",
  "level": 1,
  "timestamp": "2025-01-27T12:35:00.123Z",
  "auxiliary": {
    "selector": {
      "value": "#btn-submit",
      "type": "string"
    },
    "executionTime": {
      "value": "1250",
      "type": "integer"
    }
  }
}
```

```json
{
  "category": "llm",
  "message": "inference completed",
  "level": 1,
  "timestamp": "2025-01-27T12:34:58.456Z",
  "auxiliary": {
    "model": {
      "value": "gpt-4o",
      "type": "string"
    },
    "promptTokens": {
      "value": "3451",
      "type": "integer"
    },
    "completionTokens": {
      "value": "45",
      "type": "integer"
    }
  }
}
```

```json
{
  "category": "action",
  "message": "action failed: element not found",
  "level": 0,
  "timestamp": "2025-01-27T12:35:05.789Z",
  "auxiliary": {
    "selector": {
      "value": "#missing-btn",
      "type": "string"
    },
    "url": {
      "value": "https://example.com/form",
      "type": "string"
    }
  }
}
```

--------------------------------

### Manage Cache Directories with Versioning and Cleanup

Source: https://docs.stagehand.dev/best-practices/deterministic-agent

Demonstrates techniques for managing cache directories to prevent uncontrolled growth. This includes using version prefixes for directories and implementing cleanup of old cache versions using Node.js's `rmSync` function. Ensure proper error handling for the `rmSync` operation.

```javascript
// Versioned caches
const CACHE_VERSION = '2024-01';
const cacheDir = `cache/workflow-${CACHE_VERSION}`;

// Cleanup old versions
rmSync('cache/workflow-2023-12', { recursive: true, force: true });
```

--------------------------------

### Stagehand v2 Full Migration Example

Source: https://docs.stagehand.dev/v3/migrations/v2

A comprehensive example demonstrating the initialization, navigation, action, extraction, and observation functionalities in Stagehand v2. This serves as a baseline for migration to v3.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";
import { z } from 'zod/v3';

// Initialize
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  apiKey: process.env.BROWSERBASE_API_KEY,
  projectId: process.env.BROWSERBASE_PROJECT_ID,
  modelName: "openai/gpt-5",
  modelClientOptions: {
    apiKey: process.env.OPENAI_API_KEY
  },
  enableCaching: true,
  domSettleTimeoutMs: 5000
});

await stagehand.init();
const page = stagehand.page;

// Navigate
await page.goto("https://example.com");

// Act
await page.act({
  action: "click the login button",
  timeoutMs: 10000,
  iframes: true
});

// Extract
const ProductSchema = z.object({
  name: z.string(),
  price: z.number(),
  inStock: z.boolean()
});

const product = await page.extract({
  instruction: "extract product details",
  schema: ProductSchema,
  domSettleTimeoutMs: 5000,
  iframes: true
});

// Observe
const actions = await page.observe({
  instruction: "find all buttons",
  drawOverlay: false,
  iframes: true
});

await stagehand.close();
```

--------------------------------

### Basic Page Action with act()

Source: https://docs.stagehand.dev/v2/basics/act

Demonstrates the fundamental usage of the `act()` function to perform a single action on a web page. This is useful for simple interactions like clicking a button. The function takes a natural language string describing the desired action.

```typescript
page.act("click on add to cart")
```

```typescript
await page.goto("https://example-store.com");
await page.act("click the add to cart button");
```

```typescript
// Break it into single-step actions
await page.act("open the filters panel");
await page.act("choose 4-star rating");
await page.act("click the apply button");
```

```typescript
// Too complex - trying to do multiple things at once
await page.act("open the filters panel, choose 4-star rating, and click apply");
```

--------------------------------

### Stagehand Performance Comparison: With Auto-Caching (Subsequent Runs)

Source: https://docs.stagehand.dev/best-practices/deterministic-agent

Demonstrates the significant performance improvement on subsequent runs of a Stagehand agent when auto-caching is enabled. These runs are drastically faster and consume zero LLM tokens by reusing the cached results.

```javascript
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  cacheDir: "cache/workflow" // Reuses cache
});

const result = await agent.execute({
  instruction: "Complete workflow",
  maxSteps: 10
});

// Subsequent runs: ~2-3 seconds, 0 tokens ← 10-100x faster!
```

--------------------------------

### Initialize Stagehand with Browserbase (Advanced Configuration)

Source: https://docs.stagehand.dev/configuration/browser

Advanced configuration for Stagehand with Browserbase, including API keys, project IDs, and specific browser session parameters like proxy support, region, and browser settings. Session ID is logged upon successful initialization.

```javascript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "BROWSERBASE",
  // Optional: API Key and Project ID will be pulled directly from your environment
  apiKey: process.env.BROWSERBASE_API_KEY,
  projectId: process.env.BROWSERBASE_PROJECT_ID,
  browserbaseSessionCreateParams: {
    proxies: true,
    region: "us-west-2",
    browserSettings: {
      viewport: { width: 1920, height: 1080 },
      blockAds: true,
    },
  },
});

await stagehand.init();
console.log("Session ID:", stagehand.sessionId);
```

--------------------------------

### Execute Computer Use Agent with Stagehand (Python)

Source: https://docs.stagehand.dev/v2/best-practices/computer-use

Assigns a task to a Stagehand Computer Use Agent. It navigates to a website, configures the agent with a model, custom instructions, and API key. Finally, it executes the agent to perform a given task.

```python
import os

# Navigate to a website
await stagehand.page.goto("https://www.google.com")

agent = stagehand.agent({
    # The model to use
    model="computer-use-preview",

    # Customize the system prompt
    instructions="You are a helpful assistant that can use a web browser. Do not ask follow up questions, the user will trust your judgement.",

    # Customize the API key
    options={
        "apiKey": os.getenv("ANTHROPIC_API_KEY"),
    },
})

# Execute the agent
await agent.execute("Apply for a library card at the San Francisco Public Library")
```

--------------------------------

### Inspect Response Status and Headers in TypeScript

Source: https://docs.stagehand.dev/v3/references/response

This TypeScript snippet demonstrates how to inspect the status, status text, and headers of a navigation response. It retrieves the response using `page.goto()`, then logs the status and iterates through `response.headersArray()` to log each header's name and value. This is useful for debugging and understanding the server's response.

```typescript
const response = await page.goto("https://httpbin.org/headers");

if (response) {
  console.log(response.status(), response.statusText());
  const headers = await response.headersArray();
  headers.forEach(({ name, value }) => {
    console.log(`${name}: ${value}`);
  });
}
```

--------------------------------

### Extract Array of Listings using Stagehand

Source: https://docs.stagehand.dev/v3/references/extract

This example demonstrates extracting an array of structured objects, such as apartment listings, using Stagehand's v3 API. It utilizes Zod for defining the schema of each object within the array. The function `stagehand.extract` is used with a prompt and the array schema.

```typescript
import { z } from 'zod';

// Schema definition
const ApartmentListingsSchema = z.array(
  z.object({
    address: z.string(),
    price: z.string(),
    bedrooms: z.number()
  })
);

// Extraction with v3 API
const listings = await stagehand.extract(
  "extract all apartment listings",
  ApartmentListingsSchema
);
```

--------------------------------

### Example LLM Inference Call File Structure

Source: https://docs.stagehand.dev/configuration/logging

Demonstrates the structure of a file containing a complete LLM request, including the model call, system messages, user messages, and the DOM context.

```json
{
  "modelCall": "act",
  "messages": [
    {
      "role": "system",
      "content": "You are a browser automation assistant. You have access to these actions:\n- click\n- type\n- scroll\n..."
    },
    {
      "role": "user",
      "content": "Click the sign in button\n\nDOM:\n<html>\n  <body>\n    <button id=\"btn-1\">Sign In</button>\n    <button id=\"btn-2\">Sign Up</button>\n  </body>\n</html>"
    }
  ]
}

```

--------------------------------

### Organize Caches by Workflow using Descriptive Directories

Source: https://docs.stagehand.dev/best-practices/deterministic-agent

This example shows how to manage different agent workflows by assigning distinct, descriptive directory names to the `cacheDir` option when initializing Stagehand. This allows for better organization and separation of cached data for various tasks like login, checkout, or data extraction. It requires the `@browserbasehq/stagehand` library.

```javascript
// Login workflow
const loginStagehand = new Stagehand({
  env: "BROWSERBASE",
  cacheDir: "cache/login-workflow"
});

// Checkout workflow
const checkoutStagehand = new Stagehand({
  env: "BROWSERBASE",
  cacheDir: "cache/checkout-workflow"
});

// Data extraction workflow
const extractStagehand = new Stagehand({
  env: "BROWSERBASE",
  cacheDir: "cache/extraction-workflow"
});

```

--------------------------------

### Select Nth Element

Source: https://docs.stagehand.dev/v3/references/locator

Obtains a new locator that targets the element at a specific zero-based index within the set of matching elements. This is useful for selecting elements from a list.

```typescript
locator.nth(index: number): Locator

// Get the third button
const thirdButton = page.locator("button").nth(2);
await thirdButton.click();
```

--------------------------------

### Getting Response Status Text

Source: https://docs.stagehand.dev/v3/references/response

Retrieves the human-readable status text for the HTTP response (e.g., 'OK', 'Not Found'). This is a synchronous operation.

```typescript
response.statusText(): string
```

--------------------------------

### Define Form Submission Task (Python)

Source: https://docs.stagehand.dev/integrations/crew-ai/configuration

Defines a CrewAI task specifically for form submission on a website. The task description includes multi-step instructions for navigating to a contact page, filling in details, submitting the form, and confirming success.

```python
form_task = Task(
    description="""
    Submit a contact form:
    1. Go to https://example.com/contact
    2. Fill out the form with name 'John Doe', email 'john@example.com'
    3. Submit and confirm success
    """,
    agent=researcher,
)
```

--------------------------------

### Extract Array of Objects with Zod Schema (TypeScript)

Source: https://docs.stagehand.dev/v3/basics/extract

This snippet illustrates extracting a list of structured objects, such as apartment listings, using `extract()` with a Zod schema that defines an array of objects. Each object in the array will have properties like address, price, and square footage.

```typescript
const apartments = await stagehand.extract(
  "extract all apartment listings",
  z.array(
    z.object({
      address: z.string(),
      price: z.string(),
      sqft: z.number()
    })
  )
);
```

--------------------------------

### Initialize Stagehand and Connect Playwright

Source: https://docs.stagehand.dev/v3/integrations/playwright

Sets up Stagehand and connects Playwright to Stagehand's browser instance via Chrome DevTools Protocol (CDP). It obtains the Stagehand connection URL to establish communication.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";
import { chromium } from "playwright-core";

const stagehand = new Stagehand({
  env: "BROWSERBASE", // or "LOCAL"
  model: "openai/gpt-5",
});

await stagehand.init();

// Connect Playwright to Stagehand's browser
const browser = await chromium.connectOverCDP({
  wsEndpoint: stagehand.connectURL(),
});

const pwContext = browser.contexts()[0];
const pwPage = pwContext.pages()[0];
```

--------------------------------

### Install Stagehand, Selenium, Browserbase SDK

Source: https://docs.stagehand.dev/v3/integrations/selenium

Installs the necessary npm packages for Stagehand, Selenium WebDriver, and the Browserbase SDK. These are the core dependencies for enabling the integration.

```bash
npm install @browserbasehq/stagehand selenium-webdriver @browserbasehq/sdk
```

--------------------------------

### Configure Stagehand Environment Variables (Bash)

Source: https://docs.stagehand.dev/v2/first-steps/installation

Sets the necessary environment variables for Stagehand, including API keys for OpenAI and Browserbase, and the Browserbase Project ID. These are essential for authentication and project identification.

```bash
OPENAI_API_KEY=your_api_key
BROWSERBASE_API_KEY=your_api_key
BROWSERBASE_PROJECT_ID=your_project_id
```

--------------------------------

### Stagehand Observe Method: Specific Element Types

Source: https://docs.stagehand.dev/v3/best-practices/prompting-best-practices

When using `observe()`, be specific about the element types you are looking for to ensure accurate discovery. Vague descriptions can lead to unpredictable results.

```typescript
// Good - Specific element types
const submitButtons = await stagehand.observe("Find submit button in the form");
const dropdowns = await stagehand.observe("Find the state dropdown menu");

// Bad - Too vague
// const elements = await stagehand.observe("Find submit stuff");
// const things = await stagehand.observe("Find state selection");
```

--------------------------------

### Stagehand act() Parameter: Variables Example (TypeScript)

Source: https://docs.stagehand.dev/v3/references/act

Illustrates how to use the `variables` option within `stagehand.act()` for parameter substitution in instructions. This is particularly useful for handling sensitive data like passwords or API keys securely.

```typescript
await stagehand.act("type %password% into the password field", {
  variables: { password: process.env.USER_PASSWORD }
});
```

--------------------------------

### Execute Stagehand Workflow with Cache Fallback to Fresh Exploration

Source: https://docs.stagehand.dev/best-practices/deterministic-agent

Demonstrates executing a Stagehand workflow, attempting to use cached results first. If caching fails, it clears the cache and retries with fresh exploration. Requires Stagehand library and a browser environment. Outputs execution success or failure details.

```javascript
async function executeWithFallback() {
  const stagehand = new Stagehand({
    env: "BROWSERBASE",
    cacheDir: "cache/workflow",
    selfHeal: true // Enable self-healing
  });

  await stagehand.init();
  const page = stagehand.context.pages()[0];

  await page.goto("https://example.com");

  const agent = stagehand.agent({
    model: "anthropic/claude-sonnet-4-20250514"
  });

  try {
    // Try with cache
    const result = await agent.execute({
      instruction: "Complete the checkout process",
      maxSteps: 15
    });

    console.log("Execution successful:", result.success);
  } catch (error) {
    console.error("Cached workflow failed:", error);

    // Clear cache and retry with fresh exploration
    rmSync('cache/workflow', { recursive: true, force: true });

    console.log("Retrying with fresh exploration...");
    const retryResult = await agent.execute({
      instruction: "Complete the checkout process",
      maxSteps: 15
    });

    console.log("Retry successful:", retryResult.success);
  }

  await stagehand.close();
}
```

--------------------------------

### Connect to Existing Local Browser (TypeScript)

Source: https://docs.stagehand.dev/v2/configuration/browser

Connect Stagehand to an already running local Chrome/Chromium browser instance using its CDP URL. This allows automation of your existing browser session with its tabs and extensions. Requires the Stagehand library.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
	env: "LOCAL",
	localBrowserLaunchOptions: {
		cdpUrl: 'http://localhost:9222'
	}
});

await stagehand.init();
```

--------------------------------

### ExtractOptions Interface Definition - TypeScript

Source: https://docs.stagehand.dev/v3/references/extract

Defines the ExtractOptions interface for the stagehand.extract() method in TypeScript. This interface specifies optional parameters such as model configuration, timeout, selector, and the page object for controlling the extraction process.

```typescript
interface ExtractOptions {
  model?: ModelConfiguration;
  timeout?: number;
  selector?: string;
  page?: PlaywrightPage | PuppeteerPage | PatchrightPage | Page;
}

type ModelConfiguration =
  | string
  | {
      modelName: string;
      apiKey?: string;
      baseURL?: string;
    };
```

--------------------------------

### Example act() Response

Source: https://docs.stagehand.dev/v2/references/act

Provides an example of the JSON response structure returned by the `act()` method upon successful execution. It includes a boolean indicating success, a descriptive message, and the action performed.

```json
{
  success: true,
  message: 'Action [scrollTo] performed successfully on selector: /html[1]',
  action: 'Scrollable area of the page where user can navigate to the pricing section or other parts of the page'
}
```

--------------------------------

### Handle Navigation Errors with response.finished() in TypeScript

Source: https://docs.stagehand.dev/v3/references/response

The `response.finished()` method in TypeScript resolves when the main navigation request completes successfully or returns an Error if Chrome reports a network failure. This is useful for catching late failures like network resets. It takes no arguments and returns a Promise that resolves to `null` on success or an `Error` object on failure.

```typescript
await response.finished(): Promise<null | Error>

const result = await response.finished();
if (result instanceof Error) {
  console.error("Navigation failed", result.message);
}
```

--------------------------------

### Dispatch Click Event on Element

Source: https://docs.stagehand.dev/v3/references/locator

Synthesizes and dispatches a DOM click event directly on an element, bypassing normal pointer event handling. This is useful for elements with click listeners. It's an asynchronous operation.

```typescript
await locator.sendClickEvent(options?: EventOptions): Promise<void>
```

--------------------------------

### Agent Task Specificity Examples (TypeScript)

Source: https://docs.stagehand.dev/v2/first-steps/ai-rules

Illustrates best practices for writing agent instructions, emphasizing specificity for better task execution. Contrasts specific instructions with vague ones.

```typescript
// Good: Specific instructions
await agent.execute("Navigate to products page and filter by 'Electronics'");

// Avoid: Vague instructions  
await agent.execute("Do some stuff on this page");
```

--------------------------------

### Data Extraction and Storage with TypeScript

Source: https://docs.stagehand.dev/v2/best-practices/mcp-integrations

Illustrates setting up a Stagehand agent to extract data from websites and store it in a database using an MCP integration. This example assumes a pre-configured database client.

```typescript
const supabaseClient = await connectToMCPServer(/* config */);

const agent = stagehand.agent({
  integrations: [supabaseClient],
  instructions: `Extract data from websites and store it using available database tools.`
});

await agent.execute("Extract all restaurant information from this directory and save it to the database");
```

--------------------------------

### Get Current Page Title with title()

Source: https://docs.stagehand.dev/v3/references/page

Retrieves the title of the current browser page. This is an asynchronous operation.

```typescript
await page.title(): Promise<string>
```

--------------------------------

### Stagehand MCP Integrations Example

Source: https://docs.stagehand.dev/v3/references/agent

Shows how to integrate Stagehand with Model Context Protocol (MCP) servers or pre-connected `Client` objects. This enables the agent to utilize external tools or services exposed via MCP.

```typescript
import { Client } from "@modelcontextprotocol/sdk/client/index.js";

// Create agent with MCP integrations
const agent = stagehand.agent({
  model: "anthropic/claude-sonnet-4-20250514",
  integrations: [
    "https://mcp-server.example.com",  // MCP server URL
    mcpClientInstance  // Or pre-connected Client object
  ]
});

const result = await agent.execute("Use the external tool to process this data");

```

--------------------------------

### Configure Stagehand to Log Inference to File (TypeScript, Python)

Source: https://docs.stagehand.dev/v2/configuration/observability

Enable detailed logging of inference operations to a file by setting the `logInferenceToFile` option to `true` during Stagehand initialization. This will create an 'inference_summary' directory in your project's root, containing granular analysis data for each operation type.

```typescript
const stagehand = new Stagehand({
  logInferenceToFile: true
});
```

```python
stagehand = Stagehand(
    log_inference_to_file=True
)
```

--------------------------------

### File-Based Caching Get and Set Functions - Python

Source: https://docs.stagehand.dev/v2/best-practices/caching

Provides asynchronous functions `get_cache` and `set_cache` for handling a file-based cache stored in JSON. `get_cache` retrieves data by key, returning None on errors or if the key is absent. `set_cache` manages key-value pairs, writing them to the cache file.

```python
# Get the cached value (None if it doesn't exist)
async def get_cache(key: str) -> Optional[Dict[str, Any]]:
    try:
        async with aiofiles.open("cache.json", 'r') as f:
            cache_content = await f.read()
            parsed = json.loads(cache_content)
            return parsed.get(key)
    except (FileNotFoundError, json.JSONDecodeError):
        return None

# Set the cache value
async def set_cache(key: str, value: Dict[str, Any]) -> None:
    try:
        async with aiofiles.open("cache.json", 'r') as f:
            cache_content = await f.read()
            parsed = json.loads(cache_content)
    except (FileNotFoundError, json.JSONDecodeError):
        parsed = {}
    
    parsed[key] = value
    
    async with aiofiles.open("cache.json", 'w') as f:
        await f.write(json.dumps(parsed))
```

--------------------------------

### Link Project and Set Environment Variables

Source: https://docs.stagehand.dev/v2/best-practices/deployments

Commands to link the local project directory to a Vercel project and add necessary environment variables like API keys and project IDs. It emphasizes not committing sensitive variables to `.env` in production.

```bash
# authenticate if needed
vercel login

# link the current directory to a Vercel project (interactive)
vercel link

# Add variables via Vercel CLI
vercel env add BROWSERBASE_API_KEY
vercel env add BROWSERBASE_PROJECT_ID
# (and your model key if needed)
vercel env add GOOGLE_API_KEY
```

--------------------------------

### Example LLM Inference Response File Structure

Source: https://docs.stagehand.dev/configuration/logging

Illustrates the format of a file containing the LLM's output, including the model response, selector, method, and reasoning.

```json
{
  "modelResponse": "act",
  "rawResponse": {
    "selector": "#btn-1",
    "method": "click",
    "reasoning": "Found sign in button with ID btn-1"
  }
}

```

--------------------------------

### Handling Null Responses

Source: https://docs.stagehand.dev/v3/references/response

Illustrates how to handle scenarios where a navigation helper returns null, typically for navigations that do not involve a network request like 'data:' URLs. This allows for conditional logic based on whether a response was generated.

```typescript
const inline = await page.goto("data:text/html,<h1>inline</h1>");
if (inline === null) {
  // No network fetch happened; handle accordingly
}
```

--------------------------------

### CrewAI Task for Multi-step Navigation

Source: https://docs.stagehand.dev/v3/integrations/crew-ai/configuration

A CrewAI task definition for performing a sequence of navigation and analysis steps on a website. It involves visiting a homepage, navigating to a specific section, filtering results, and extracting details from the highest-rated product.

```python
navigation_task = Task(
    description="""
    Navigate and analyze:
    1. Start at homepage
    2. Navigate to products section
    3. Filter by 'Electronics' category
    4. Find and extract details of highest-rated product
    """,
    agent=researcher,
)
```

--------------------------------

### Customize Local Browser Launch Options (TypeScript)

Source: https://docs.stagehand.dev/v2/configuration/browser

Configure advanced options for launching a local browser instance with Stagehand, such as headless mode, developer tools, viewport size, and custom arguments. Requires the Stagehand library.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "LOCAL",
  localBrowserLaunchOptions: {
    headless: false, // Show browser window
    devtools: true, // Open developer tools
    viewport: { width: 1280, height: 720 },
    executablePath: '/opt/google/chrome/chrome', // Custom Chrome path
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-web-security',
      '--allow-running-insecure-content',
    ],
    env: {
      NODE_ENV: "development",
      DEBUG: "true",
    },
  },
});

await stagehand.init();
```

--------------------------------

### Type Text into Page - TypeScript

Source: https://docs.stagehand.dev/v3/references/page

Simulates typing text into an input field on the page. Supports options for delay between key presses and simulating mistakes. This function dispatches keyboard events to mimic user input.

```typescript
await page.type(text: string, options?: TypeOptions): Promise<void>
```

--------------------------------

### Example Stagehand ActResult JSON Response

Source: https://docs.stagehand.dev/v3/references/act

Provides an example of the JSON response structure returned by Stagehand after an action is executed. It includes fields like success status, a message, the action description, and an array of executed actions with their details.

```json
{
  "success": true,
  "message": "Action completed successfully",
  "actionDescription": "Clicked the submit button",
  "actions": [
    {
      "selector": "/html/body/form/button[1]",
      "description": "Submit button at bottom of form",
      "method": "click",
      "arguments": []
    }
  ]
}
```

--------------------------------

### Get Current Page URL with url()

Source: https://docs.stagehand.dev/v3/references/page

Retrieves the current URL of the browser page. This is a synchronous operation.

```typescript
page.url(): string
```

--------------------------------

### Execute Tasks with Stagehand Agents (Python)

Source: https://docs.stagehand.dev/v2/first-steps/ai-rules

Provides examples of executing tasks using Stagehand agents. It covers simple task execution and complex multi-step tasks with options such as setting a maximum number of steps, enabling automatic screenshots, and configuring delays between actions.

```python
# Simple task
result = await agent.execute("Play a game of 2048")
```

```python
# Complex multi-step task with options
result = await agent.execute(
    instruction="Apply for the first engineer position with mock data",
    max_steps=20,
    auto_screenshot=True,
    wait_between_actions=1000  # milliseconds
)
```

--------------------------------

### Create Stagehand project file structure

Source: https://docs.stagehand.dev/v3/best-practices/deployments

Commands to create the necessary directories and files for a Stagehand project on Vercel. This includes an 'api' directory for the serverless function and configuration files.

```bash
mkdir -p api
touch api/run.ts package.json vercel.json tsconfig.json
```

--------------------------------

### Simple Data Extraction with Stagehand (TypeScript)

Source: https://docs.stagehand.dev/v3/first-steps/ai-rules

Extracts simple string data from a page using a natural language instruction without requiring a predefined schema. Returns a default object with an 'extraction' field or allows direct destructuring.

```typescript
// Extract returns a default object with 'extraction' field
const result = await stagehand.extract("extract the sign in button text");

console.log(result);
// Output: { extraction: "Sign in" }

// Or destructure directly
const { extraction } = await stagehand.extract(
  "extract the sign in button text",
);
console.log(extraction); // "Sign in"
```

--------------------------------

### Stagehand Server Actions (TypeScript)

Source: https://docs.stagehand.dev/v2/integrations/vercel/configuration

Defines server actions for managing Stagehand and Browserbase sessions in a Next.js application. It includes functions to initialize Stagehand, run the main automation script, and create Browserbase sessions.

```typescript
// 🤘 Welcome to Stagehand!
// This file is from the [Stagehand docs](https://docs.stagehand.dev/sections/examples/nextjs).

"use server";

import { Stagehand } from "@browserbasehq/stagehand";
import { z } from "zod/v3";
import { Browserbase } from "@browserbasehq/sdk";

/**
 * Run the main Stagehand script
 */
async function main(stagehand: Stagehand) {
  // You can use the `page` instance to write any Playwright code
  // For more info: https://playwright.dev/docs/pom
  const page = stagehand.page;

  // In this example, we'll get the title of the Stagehand quickstart page
  await page.goto("https://docs.stagehand.dev/");
  await page.act("click the quickstart link");
  const { title } = await page.extract({
    instruction: "extract the main heading of the page",
    schema: z.object({
      title: z.string(),
    }),
  });

  return title;
}

/**
 * Initialize and run the main() function
 */
export async function runStagehand(sessionId?: string) {
  const stagehand = new Stagehand({
    env: "BROWSERBASE",
    apiKey: process.env.BROWSERBASE_API_KEY,
    projectId: process.env.BROWSERBASE_PROJECT_ID,
    verbose: 1,
    logger: console.log,
    browserbaseSessionID: sessionId,
    disablePino: true,
  });
  await stagehand.init();
  await main(stagehand);
  await stagehand.close();
}

/**
 * Start a Browserbase session
 */
export async function startBBSSession() {
  const browserbase = new Browserbase();
  const session = await browserbase.sessions.create({
    projectId: process.env.BROWSERBASE_PROJECT_ID!,
  });
  const debugUrl = await browserbase.sessions.debug(session.id);
  return {
    sessionId: session.id,
    debugUrl: debugUrl.debuggerFullscreenUrl,
  };
}

```

--------------------------------

### Break Down Large Extractions (TypeScript)

Source: https://docs.stagehand.dev/v2/basics/extract

Addresses performance issues by breaking down large extraction tasks into smaller, manageable chunks. This approach helps prevent timeouts and improves efficiency for large datasets.

```typescript
// Instead of extracting everything at once
const allData = [];
const pageNumbers = [1, 2, 3, 4, 5];


```

--------------------------------

### Initialize Stagehand Agent with CUA and Google Gemini Model

Source: https://docs.stagehand.dev/configuration/models

This example shows how to initialize a Stagehand agent with Computer Use Agent (CUA) support, specifically using a Google Gemini CUA model. The 'cua' parameter is set to true, and the model is specified as 'google/gemini-2.5-computer-use-preview-10-2025'. This is useful for agents requiring specialized CUA capabilities.

```javascript
const agent = stagehand.agent({
  cua: true,
  model: "google/gemini-2.5-computer-use-preview-10-2025",
  // GOOGLE_GENERATIVE_AI_API_KEY is auto-loaded from .env
  // ... other agent options
});

```

--------------------------------

### Handle Action Timeouts and Element Not Found errors

Source: https://docs.stagehand.dev/v2/basics/act

Implement error handling for `act` timeouts or failures, often caused by elements not being found. This includes strategies like waiting for the DOM to load, using `observe()` to check element state, and trying more specific instructions or alternative selectors.

```TypeScript
// Handle timeout and element not found issues
try {
  await page.act("click the submit button", { timeout: 30000 });
} catch (error) {
  // Check if page is fully loaded
  await page.waitForLoadState('domcontentloaded');
  
  // Use observe to check element state
  const [element] = await page.observe("find the submit button");
  
  if (element) {
    console.log("Element found, trying more specific instruction");
    await page.act("click the submit button at the bottom of the form");
  } else {
    console.log("Element not found, trying alternative selector");
    await page.act("click the button with text 'Submit'");
  }
}
```

```Python
# Placeholder for Python implementation of handling timeouts and element not found
# The TypeScript example demonstrates waiting for load state, observing elements,
# and retrying with more specific instructions or alternative selectors.
# A Python equivalent would follow a similar logic using Stagehand's Python API.
```

--------------------------------

### Install Stagehand and Playwright

Source: https://docs.stagehand.dev/v3/integrations/playwright

Installs the necessary Stagehand and Playwright packages using npm. This is the first step to integrating Playwright with Stagehand.

```bash
npm install @browserbasehq/stagehand playwright-core
```

--------------------------------

### Use Descriptive Cache Directory Names in Stagehand

Source: https://docs.stagehand.dev/best-practices/deterministic-agent

Illustrates the recommended practice of using descriptive names for Stagehand cache directories to organize them by workflow or feature. This improves maintainability and clarity compared to generic names.

```javascript
// Good: descriptive cache names
cacheDir: "cache/user-registration"
cacheDir: "cache/product-search"
cacheDir: "cache/checkout-flow"

// Avoid: generic names
cacheDir: "cache"
cacheDir: "my-cache"
```

--------------------------------

### Extract URL/Link with Context (TypeScript)

Source: https://docs.stagehand.dev/v2/basics/extract

Extracts a URL or link from a webpage using Zod's `z.string().url()` validator in TypeScript. This is useful for capturing web addresses, including image links, and ensuring they are valid URLs.

```typescript
import { z } from 'zod/v3';

const extraction = await page.extract({
 instruction: "extract the link to the 'contact us' page",
 schema: z.object({
 link: z.string().url(), // note the usage of z.string().url() here
 }),
});

console.log("the link to the contact us page is: ", extraction.link);

```

--------------------------------

### Execute Method API

Source: https://docs.stagehand.dev/v2/references/agent

This section details how to use the `execute` method of an `AgentInstance` to perform tasks. It supports both string instructions and detailed options, with examples provided for TypeScript and Python.

```APIDOC
## Execute Method API

### Description
This endpoint allows the execution of tasks defined by instructions using the created agent instance. You can provide a simple string instruction or a more detailed options object to control execution parameters like maximum steps and auto-screenshots.

### Method
`await agent.execute(instruction: string): Promise<AgentResult>` (TypeScript)
`await agent.execute(options: AgentExecuteOptions): Promise<AgentResult>` (TypeScript)
`await agent.execute(instruction: str) -> AgentResult` (Python)
`await agent.execute({...options dict...}) -> AgentResult` (Python)

### Parameters
#### Path Parameters
None

#### Query Parameters
None

#### Request Body (or instruction string)
- **instruction** (string) - Required - High-level task description in natural language.
- **maxSteps** (number) - Optional - Maximum number of actions the agent can take. Default: `20`.
- **autoScreenshot** (boolean) - Optional - Whether to take screenshots before each action. Default: `true`.
- **waitBetweenActions** (number) - Optional - Delay in milliseconds between actions. Default: `0`.
- **context** (string) - Optional - Additional context or constraints for the agent.

### Request Example
**TypeScript (String Instruction):**
```typescript
await agent.execute(instruction: string): Promise<AgentResult>
```

**TypeScript (Options Object):**
```typescript
await agent.execute(options: AgentExecuteOptions): Promise<AgentResult>
```

**Python (String Instruction):**
```python
await agent.execute(instruction: str) -> AgentResult
```

**Python (Options Dictionary):**
```python
await agent.execute({
    "instruction": str,
    "max_steps": int = 20,
    "auto_screenshot": bool = True,
    "wait_between_actions": int = 0,
    "context": str = None
}) -> AgentResult
```

### Response
#### Success Response (200)
- **AgentResult** (object) - The result of the agent's execution, typically containing outputs, steps taken, and any errors.

#### Response Example
**TypeScript:**
```json
{
  "output": "string",
  "steps": [
    {
      "action": "string",
      "result": "string"
    }
  ],
  "error": "string" // optional
}
```

**Python:**
```json
{
  "output": "string",
  "steps": [
    {
      "action": "string",
      "result": "string"
    }
  ],
  "error": "string" // optional
}
```
```

--------------------------------

### Checking for Successful HTTP Status

Source: https://docs.stagehand.dev/v3/references/response

A convenience method that returns true for 2xx HTTP status codes and false otherwise. This is a synchronous operation.

```typescript
response.ok(): boolean
```

--------------------------------

### TypeScript: Data Extraction and Storage with MCP and Supabase

Source: https://docs.stagehand.dev/v3/best-practices/mcp-integrations

Illustrates using a Stagehand agent with an MCP server integrated with Supabase for extracting data from websites and storing it in a database. Assumes a Supabase client is available and configured.

```typescript
const supabaseClient = await connectToMCPServer(/* config */);

const agent = stagehand.agent({
  integrations: [supabaseClient],
  systemPrompt: `Extract data from websites and store it using available database tools.`
});

await agent.execute("Extract all restaurant information from this directory and save it to the database");
```

--------------------------------

### Browserbase Stagehand Act

Source: https://docs.stagehand.dev/v3/integrations/mcp/tools

Performs an action on the current web page using natural language instructions. This allows for flexible interaction with web elements.

```APIDOC
## browserbase_stagehand_act

### Description
Perform an action on the web page using natural language.

### Method
POST

### Endpoint
/browserbase_stagehand_act

### Parameters
#### Request Body
- **action** (string) - Required - The action to perform (e.g., "click the login button", "fill form field")

### Request Example
```json
{
  "action": "click the login button"
}
```

### Response
#### Success Response (200)
No specific response fields documented, implies success status.

#### Response Example
```json
{
  "status": "success"
}
```
```

--------------------------------

### Locator TextContent Method Signature in TypeScript

Source: https://docs.stagehand.dev/v3/references/locator

Defines the `textContent()` method for getting the raw text content of an element, equivalent to its `textContent` property. It returns a promise resolving to a string.

```typescript
await locator.textContent(): Promise<string>
```

--------------------------------

### response.finished()

Source: https://docs.stagehand.dev/v3/references/response

Resolves to null when the main navigation request completes successfully, or to an Error if Chrome reports Network.loadingFailed. This mirrors Playwright’s response.finished() contract and is especially helpful for catching late failures such as network resets or blocked responses.

```APIDOC
## Response finished()

### Description
Resolves to `null` when the main navigation request completes successfully, or to an `Error` if Chrome reports `Network.loadingFailed`. This mirrors Playwright’s `response.finished()` contract and is especially helpful for catching late failures such as network resets or blocked responses.

### Method
`await response.finished(): Promise<null | Error>`

### Parameters
None

### Request Example
```typescript
const result = await response.finished();
if (result instanceof Error) {
  console.error("Navigation failed", result.message);
}
```

### Response
#### Success Response (null)
- `null` - Indicates the navigation request completed successfully.

#### Error Response (Error)
- `Error` - An error object if Chrome reports `Network.loadingFailed`.

#### Response Example
```json
// On success
null

// On failure
{
  "message": "Navigation failed"
}
```

### Returned From
* `await page.goto(url, options?)`
* `await page.reload(options?)
* `await page.goBack(options?)
* `await page.goForward(options?)
```

--------------------------------

### Basic Page Action with act() - Python

Source: https://docs.stagehand.dev/v2/basics/act

Illustrates the basic usage of the `act()` function in Python for interacting with web pages. Similar to TypeScript, it accepts natural language commands to execute actions. This version shows navigating to a URL and clicking an element.

```python
await page.goto("https://example-store.com")
await page.act("click the add to cart button")
```

```python
# Break it into single-step actions
await page.act("open the filters panel")
await page.act("choose 4-star rating")
await page.act("click the apply button")
```

```python
# Too complex - trying to do multiple things at once
await page.act("open the filters panel, choose 4-star rating, and click apply")
```

--------------------------------

### Browserbase Stagehand Get URL

Source: https://docs.stagehand.dev/v3/integrations/mcp/tools

Retrieves the current URL of the browser page. This includes the protocol, domain, path, and any query parameters or fragments.

```APIDOC
## browserbase_stagehand_get_url

### Description
Get the current URL of the browser page.

### Method
GET

### Endpoint
/browserbase_stagehand_get_url

### Parameters
No input parameters required.

### Request Example
```
GET /browserbase_stagehand_get_url
```

### Response
#### Success Response (200)
- **url** (string) - The complete URL of the current page.

#### Response Example
```json
{
  "url": "https://example.com/path?query=value#fragment"
}
```
```

--------------------------------

### Provide Specific Instructions to Agent

Source: https://docs.stagehand.dev/v3/basics/agent

Enhance agent performance by providing detailed and specific instructions. Vague instructions can lead to inaccurate or incomplete results. The 'Do this' example demonstrates how to formulate a precise request.

```typescript
await agent.execute("Find Italian restaurants in Brooklyn that are open after 10pm and have outdoor seating");
```

--------------------------------

### Getting Lowercase Header Map

Source: https://docs.stagehand.dev/v3/references/response

Returns a map of response headers where all keys are lowercase. This matches Playwright's `headers()` behavior and is a synchronous operation.

```typescript
response.headers(): Record<string, string>
```

--------------------------------

### Version Control for Caches (gitignore & TypeScript)

Source: https://docs.stagehand.dev/v3/best-practices/deterministic-agent

This snippet shows how to use .gitignore to commit cache directories for deterministic CI/CD pipelines and a TypeScript example for initializing Stagehand with a committed cache directory. It ensures consistent behavior across environments.

```gitignore
# .gitignore

# Commit cache directories for deterministic CI/CD
!cache/
!cache/**/*.json
```

```typescript
// CI/CD pipeline will use pre-generated cache
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  cacheDir: "cache/production-workflow" // Committed to repo
});
```

--------------------------------

### Initialize Stagehand with a Committed Cache Directory

Source: https://docs.stagehand.dev/best-practices/deterministic-agent

Initializes the Stagehand instance using a cache directory that is committed to version control. This ensures that CI/CD environments can reliably access pre-generated cache files for consistent execution.

```javascript
// CI/CD pipeline will use pre-generated cache
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  cacheDir: "cache/production-workflow" // Committed to repo
});
```

--------------------------------

### POST /page/type

Source: https://docs.stagehand.dev/v3/references/page

Types the given text into the page, simulating keyboard events.

```APIDOC
## POST /page/type

### Description
Types the given text into the page, simulating keyboard events. This method dispatches keyboard events.

### Method
POST

### Endpoint
/page/type

### Parameters
#### Request Body
- **text** (string) - Required - The text to type.
- **options** (object) - Optional - Optional typing configuration.
  - **delay** (number) - Optional - Delay between key presses in milliseconds.
  - **withMistakes** (boolean) - Optional - Simulates typing with occasional mistakes and corrections. Defaults to `false`.

### Request Example
```json
{
  "text": "Hello, World!",
  "options": {
    "delay": 100,
    "withMistakes": true
  }
}
```

### Response
#### Success Response (200)
- **status** (string) - Indicates the success of the operation.

#### Response Example
```json
{
  "status": "success"
}
```
```

--------------------------------

### Initialize Stagehand and Use deepLocator

Source: https://docs.stagehand.dev/v3/references/deeplocator

Initializes Stagehand in a browser environment and demonstrates the usage of the deepLocator method to find and click an element within an iframe.

```typescript
const stagehand = new Stagehand({ env: "BROWSERBASE" });
await stagehand.init();
const page = stagehand.context.pages()[0];

// Deep locator with iframe traversal
const button = page.deepLocator("iframe#myframe >> button.submit");
await button.click();
```

--------------------------------

### Stagehand act() Method

Source: https://docs.stagehand.dev/v3/references/act

The act() method allows you to perform browser actions. It can accept a natural language instruction or a deterministic Action object. Options can be provided to configure the AI model, variables, timeout, and the target page.

```APIDOC
## POST /websites/stagehand_dev/act

### Description
Performs browser actions using natural language instructions or predefined action objects.

### Method
POST

### Endpoint
/websites/stagehand_dev/act

### Parameters
#### Request Body
- **instruction** (string) - Required - Natural language description of the action to perform. Use `%variableName%` syntax to reference variables.
- **action** (Action Object) - Required - A deterministic action to perform.
  - **selector** (string) - Required - The selector (XPath, CSS selector, etc.) used to target the element
  - **description** (string) - Required - Description of the action - used for self-healing
  - **method** (string) - Required - The method used (e.g., "click", "fill", "type")
  - **arguments** (string[]) - Required - Arguments passed to the method
- **options** (ActOptions Object) - Optional - Configuration for the action.
  - **model** (ModelConfiguration) - Optional - Configure the AI model to use for this action.
    - **modelName** (string) - Required - The model name (e.g., `anthropic/claude-sonnet-4-5`, `google/gemini-2.5-flash`)
    - **apiKey** (string) - Optional - API key for the model provider (overrides default)
    - **baseURL** (string) - Optional - Base URL for the API endpoint (for custom endpoints or proxies)
  - **variables** (Record<string, string>) - Optional - Key-value pairs for variable substitution using `%variableName%` syntax in your instruction. Variables are **not shared with LLM providers**, making them ideal for sensitive data like passwords and API keys.
  - **timeout** (number) - Optional - Maximum time in **milliseconds** to wait for the action to complete. Default varies by configuration.
  - **page** (PlaywrightPage | PuppeteerPage | PatchrightPage | Page) - Optional - Specify which page to perform the action on. Supports multiple browser automation libraries.

### Request Example
```json
{
  "instruction": "Type 'mysecretpassword' into the password field",
  "options": {
    "variables": {
      "password": "mysecretpassword"
    },
    "timeout": 5000
  }
}
```

```json
{
  "action": {
    "selector": "#password-input",
    "description": "Password input field",
    "method": "fill",
    "arguments": ["mysecretpassword"]
  }
}
```

### Response
#### Success Response (200)
- **result** (ActResult) - The result of the performed action.

#### Response Example
```json
{
  "result": {
    "status": "success",
    "message": "Action completed successfully."
  }
}
```
```

--------------------------------

### Handle unexpected multi-step actions with Agent Fallback (TypeScript)

Source: https://docs.stagehand.dev/v3/best-practices/agent-fallbacks

This code snippet demonstrates how to use an agent fallback in Stagehand. It first attempts a direct action using `stagehand.act()`. If this fails (due to unexpected page changes), it falls back to using `stagehand.agent()` to discover and execute the necessary steps. The agent is configured with a model and a system prompt, and its execution includes an instruction and a maximum step limit. Error handling is included to report success or failure.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

try {
  await stagehand.act("click the 'Sign In' button");
} catch (err) {
  console.log("Agent fallback triggered");

  const agent = stagehand.agent({
    model: "anthropic/claude-sonnet-4-20250514",
    systemPrompt: "You are a helpful assistant that can use a web browser.",
  });

  const result = await agent.execute({
    instruction: "Find and click Sign In button",
    maxSteps: 10,
  });

  console.log(result.success ? "Agent fallback success" : "Agent fallback failed");

  if (!result.success) throw err;
}
```

--------------------------------

### Connect to Existing Browserbase Session with Stagehand

Source: https://docs.stagehand.dev/configuration/browser

Connects Stagehand to a pre-existing Browserbase session using its unique session ID. This allows resuming or interacting with a session that was created previously.

```javascript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "BROWSERBASE",
  browserbaseSessionID: "existing-session-uuid-here",
});

await stagehand.init();
console.log("Resumed Session ID:", stagehand.sessionId);
```

--------------------------------

### File-Based Caching Get and Set Functions - TypeScript

Source: https://docs.stagehand.dev/v2/best-practices/caching

Implements asynchronous functions `getCache` and `setCache` for managing a simple file-based cache using JSON. `getCache` retrieves a value by key, returning undefined if not found or if an error occurs. `setCache` updates or adds a key-value pair to the cache file.

```typescript
// Get the cached value (undefined if it doesn't exist)
async function getCache(key: string): Promise<ObserveResult | undefined> {
  try {
    const cache = await readFile("cache.json");
    const parsed = JSON.parse(cache);
    return parsed[key];
  } catch {
    return undefined;
  }
}

// Set the cache value
async function setCache(key: string, value: ObserveResult): Promise<void> {
  const cache = await readFile("cache.json");
  const parsed = JSON.parse(cache);
  parsed[key] = value;
  await writeFile("cache.json", JSON.stringify(parsed));
}
```

--------------------------------

### Scroll Element to Position

Source: https://docs.stagehand.dev/v3/references/locator

Scrolls an element or the window to a specified scroll percentage. This method is asynchronous and can target specific elements or the main document scroll.

```typescript
await locator.scrollTo(percent: number | string): Promise<void>
```

--------------------------------

### Enable Advanced Stealth Mode

Source: https://docs.stagehand.dev/v2/integrations/mcp/configuration

Activates advanced anti-detection features for stealthier browsing sessions. This feature is exclusive to Scale Plan users and requires Browserbase API and Project IDs, plus an optional Gemini API key.

```json
{
  "mcpServers": {
    "browserbase": {
      "command": "npx",
      "args": ["@browserbasehq/mcp-server-browserbase", "--advancedStealth"],
      "env": {
        "BROWSERBASE_API_KEY": "your_api_key",
        "BROWSERBASE_PROJECT_ID": "your_project_id",
        "GEMINI_API_KEY": "your_gemini_api_key"
      }
    }
  }
}
```

--------------------------------

### Stagehand Action with Variables

Source: https://docs.stagehand.dev/v3/references/act

Demonstrates how to use variables within Stagehand actions. These variables are local to the action and not shared with LLM providers. It shows typing into fields and then clicking a login button.

```typescript
// Variables are NOT shared with LLM providers
await stagehand.act("type %username% into the email field", {
  variables: { username: "user@example.com" }
});

await stagehand.act("type %password% into the password field", {
  variables: { password: process.env.USER_PASSWORD }
});

await stagehand.act("click the login button");
```

--------------------------------

### Extract Product Data Across Pages (Python)

Source: https://docs.stagehand.dev/v2/basics/extract

This Python snippet illustrates the process of extracting product data across multiple pages. It iterates through page numbers, navigates to each page, extracts data using a defined schema, and collects all product information. A timeout is set for each extraction.

```python
# Instead of extracting everything at once
all_data = []
page_numbers = [1, 2, 3, 4, 5]

for page_num in page_numbers:
    await page.act(f"navigate to page {page_num}")
    
    page_data = await page.extract(
        "extract product data from the current page only",
        schema=ProductPageSchema,
        timeout_ms=60000  # 60 second timeout
    )
    
    all_data.extend(page_data.products)
```

--------------------------------

### Initialize Stagehand and Get Full History

Source: https://docs.stagehand.dev/v3/best-practices/history

Initializes the Stagehand instance, performs an action, and then retrieves and logs the complete operation history. It requires the '@browserbasehq/stagehand' package.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({ env: "BROWSERBASE" });
await stagehand.init();
const page = stagehand.context.pages()[0];

await page.goto("https://example.com");
await stagehand.act("click login button");

// Get complete history
const history = await stagehand.history;

console.log(`Total operations: ${history.length}`);
history.forEach((entry, i) => {
  console.log(`${i + 1}. ${entry.method} at ${entry.timestamp}`);
});

await stagehand.close();
```

--------------------------------

### Web Search and Browser Automation with TypeScript

Source: https://docs.stagehand.dev/v2/best-practices/mcp-integrations

Shows how to configure a Stagehand agent to perform web searches and then use browser automation based on the search results. This requires providing an MCP endpoint and relevant API key.

```typescript
const agent = stagehand.agent({
  integrations: [`https://mcp.exa.ai/mcp?exaApiKey=${process.env.EXA_API_KEY}`],
  instructions: `First search for current information, then use the browser to complete tasks based on what you find.`
});

await agent.execute("Find the best laptop deals for 2025 and navigate to purchase the top recommendation");
```

--------------------------------

### Browserbase Stagehand Extract

Source: https://docs.stagehand.dev/v2/integrations/mcp/tools

Extracts all text content from the current web page, filtering out non-textual elements like CSS and JavaScript.

```APIDOC
## browserbase_stagehand_extract

### Description
Extract all text content from the current page (filters out CSS and JavaScript).

### Method
POST

### Endpoint
/browserbase_stagehand_extract

### Parameters
(No input parameters required)

### Request Example
```json
{
  "message": "extract text"
}
```

### Response
#### Success Response (200)
- **textContent** (string) - The extracted text content from the page.

#### Response Example
```json
{
  "textContent": "This is the main content of the page."
}
```
```

--------------------------------

### Stagehand Multi-Page Actions

Source: https://docs.stagehand.dev/v3/references/act

Demonstrates how to manage and perform actions across multiple browser pages.

```APIDOC
## Stagehand Multi-Page Actions

### Description
This example shows how to create and interact with multiple browser pages using Stagehand. You can perform specific actions on designated pages by referencing them.

### Method
Not Applicable (Code Example)

### Endpoint
Not Applicable (Code Example)

### Parameters
Not Applicable (Code Example)

### Request Example
Not Applicable (Code Example)

### Response
Not Applicable (Code Example)

### Code Example
```typescript
// Create multiple pages
const page1 = stagehand.context.pages()[0];
const page2 = await stagehand.context.newPage();

// Perform actions on specific pages
await stagehand.act("click the first link", { page: page1 });
await stagehand.act("click the second link", { page: page2 });
```
```

--------------------------------

### Configure DOM Settle Timeout (Long)

Source: https://docs.stagehand.dev/v3/configuration/browser

Sets a longer DOM settle timeout (5000ms) for Stagehand, intended for dynamic or animated pages. This provides ample time for the DOM to stabilize, ensuring actions are performed on fully rendered elements. It requires the Stagehand library.

```typescript
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  domSettleTimeout: 5000 // Longer wait for stability
});
```

--------------------------------

### URL Extraction with Stagehand (TypeScript)

Source: https://docs.stagehand.dev/v3/first-steps/ai-rules

Extracts URLs from a page, utilizing Zod's `z.string().url()` for validation. This is useful for collecting navigation links or other web addresses.

```typescript
const { links } = await stagehand.extract(
  "extract all navigation links",
  z.object({
    links: z.array(z.string().url()),
  }),
);
```

--------------------------------

### Create and Interact with a Locator in TypeScript

Source: https://docs.stagehand.dev/v3/references/locator

Demonstrates initializing Stagehand, obtaining a page object, creating a locator using a CSS selector, and performing a click action. This snippet highlights the basic workflow for element interaction.

```typescript
const stagehand = new Stagehand({ env: "LOCAL" });
await stagehand.init();
const page = stagehand.context.pages()[0];

// Create a locator
const button = page.locator("button.submit");
await button.click();
```

--------------------------------

### Handle Stagehand Action Timeouts and Element Not Found (TypeScript)

Source: https://docs.stagehand.dev/v3/basics/act

This TypeScript code handles scenarios where Stagehand actions time out or fail because an element is not found. It includes waiting for the DOM to load, using `observe()` to check element state, and attempting more specific instructions.

```typescript
// Handle timeout and element not found issues
try {
  await stagehand.act("click the submit button", { timeout: 30000 });
} catch (error) {
  // Check if page is fully loaded
  await page.waitForLoadState('domcontentloaded');

  // Use observe to check element state
  const [element] = await stagehand.observe("find the submit button");

  if (element) {
    console.log("Element found, trying more specific instruction");
    await stagehand.act("click the submit button at the bottom of the form");
  } else {
    console.log("Element not found, trying alternative selector");
    await stagehand.act("click the button with text 'Submit'");
  }
}
```

--------------------------------

### Initialize Stagehand with Production Logger

Source: https://docs.stagehand.dev/v3/configuration/logging

This snippet shows how to instantiate a Stagehand object, passing a production logger and disabling Pino for potentially avoiding duplicate processing. It assumes 'productionLogger' is an already defined logging function.

```typescript
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  verbose: 1,
  logger: productionLogger,
  disablePino: true
  // restOfYourConfiguration...
})
```

--------------------------------

### Configure Stagehand with a Generic Provider Client

Source: https://docs.stagehand.dev/configuration/models

This example shows how to initialize Stagehand with a custom LLM client using a generic provider from the Vercel AI SDK. This is useful for unsupported providers or custom configurations.

```typescript
import { createProvider } from '@ai-sdk/provider';
import { AISdkClient } from '@browserbasehq/stagehand';

const provider = createProvider({
  apiKey: 'xxxxxxxxx',
});

const providerClient = new AISdkClient({
  model: provider("model/name"),
});

const stagehand = new Stagehand({
  env: "BROWSERBASE",
  llmClient: providerClient
});

await stagehand.init();

```

--------------------------------

### Discover Login Button using observe()

Source: https://docs.stagehand.dev/basics/observe

This snippet demonstrates the basic usage of the observe() function to find a specific actionable element, such as a login button, on a web page. It returns a promise that resolves to an array of potential actions.

```javascript
await stagehand.observe("find the login button");
```

--------------------------------

### Accessing Pages: Stagehand v2 vs v3

Source: https://docs.stagehand.dev/v3/migrations/v2

Demonstrates the shift from direct page access in v2 to using the Context API for page management in v3. v3 allows accessing existing pages or awaiting the active page.

```typescript
const stagehand = new Stagehand({ env: "LOCAL" });
await stagehand.init();

// Direct page access in v2
const page = stagehand.page;
await page.goto("https://example.com");
```

```typescript
const stagehand = new Stagehand({ env: "LOCAL" });
await stagehand.init();

// Access via context in v3
const page = stagehand.context.pages()[0];
await page.goto("https://example.com");

// Or `await` the active page
const page = stagehand.context.awaitActivePage();
await page.goto("https://example.com");
```

--------------------------------

### Cache Actions with Stagehand's act() Function

Source: https://docs.stagehand.dev/best-practices/caching

This snippet demonstrates how to enable caching for actions performed using the `act()` function in Stagehand. By specifying a `cacheDir` during Stagehand initialization, subsequent calls to `act()` with the same instruction and variables will reuse cached results instead of performing new LLM inferences. This significantly speeds up repeated actions and reduces costs. Variables are also supported with caching.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "BROWSERBASE",
  cacheDir: "act-cache", // Specify a cache directory
});

await stagehand.init();
const page = stagehand.context.pages()[0];

await page.goto("https://browserbase.github.io/stagehand-eval-sites/sites/iframe-same-proc-scroll/");

// First run: uses LLM inference and caches
// Subsequent runs: reuses cached action
await stagehand.act("scroll to the bottom of the iframe");

// Variables work with caching too
await stagehand.act("fill the username field with %username%", {
  variables: {
    username: "fakeUsername",
  },
});

```

--------------------------------

### Monitor Token Usage with Stagehand

Source: https://docs.stagehand.dev/best-practices/cost-optimization

Shows how to access and log token usage metrics from Stagehand to estimate costs. This helps in tracking spending and identifying optimization opportunities.

```javascript
// Monitor token usage
const metrics = await stagehand.metrics;
console.log(`Total tokens: ${metrics.totalPromptTokens + metrics.totalCompletionTokens}`);
console.log(`Estimated cost: $${(metrics.totalPromptTokens + metrics.totalCompletionTokens) * 0.00001}`);

```

--------------------------------

### Install Vercel CLI

Source: https://docs.stagehand.dev/v2/best-practices/deployments

Installs the Vercel Command Line Interface (CLI) globally for managing Vercel projects and deployments. Supports multiple package managers like pnpm, yarn, npm, and bun.

```bash
pnpm i -g vercel
```

```bash
yarn global add vercel
```

```bash
npm i -g vercel
```

```bash
bun add -g vercel
```

--------------------------------

### Implement Agent Fallback for Failed Actions (TypeScript, Python)

Source: https://docs.stagehand.dev/v2/best-practices/agent-fallbacks

Demonstrates how to use an agent as a fallback mechanism when a direct action like `page.act()` fails. It catches exceptions, initializes an AI agent with specific instructions and a model, and attempts to execute the desired action using the agent. This is useful for dynamic web pages where UI elements might move or change. It logs the outcome and re-throws the original error if the agent also fails.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

try {
  await page.act("click the 'Sign In' button");
} catch (err) {
  console.log("Agent fallback triggered");

  const agent = stagehand.agent({
    provider: "anthropic",
    model: "claude-sonnet-4-20250514",
    instructions: "You are a helpful assistant that can use a web browser.",
  });

  const result = await agent.execute({
    instruction: "Find and click Sign In button",
    maxSteps: 10,
  });

  console.log(result.success ? "Agent fallback success" : "Agent fallback failed");

  if (!result.success) throw err;
}
```

```python
from stagehand import Stagehand

try:
    await page.act("click the 'Sign In' button")
except Exception as err:
    print("Agent fallback triggered")

    agent = stagehand.agent({
        "provider": "anthropic",
        "model": "claude-sonnet-4-20250514",
        "instructions": "Complete the action, handling any new steps required.",
    })

    result = await agent.execute({
        "instruction": "Find and click Sign In button",
        "max_steps": 10,
    })

    print("Agent fallback success" if result.success else "Agent fallback failed")

    if not result.success:
        raise err
```

--------------------------------

### deepLocator Syntax and Hop Notation Examples

Source: https://docs.stagehand.dev/v3/references/deeplocator

Illustrates the syntax for creating a deep locator using the page.deepLocator() method, including examples with single and multiple iframe hops, and combinations of CSS and XPath.

```typescript
// Single iframe hop
page.deepLocator("iframe#payment >> input#card-number")

// Multiple iframe hops
page.deepLocator("iframe#level1 >> iframe#level2 >> div.content")

// XPath with hops
page.deepLocator("//iframe[@id='myframe'] >> //button[@class='submit']")

// CSS with XPath target
page.deepLocator("iframe.widget >> xpath=//div[@data-id='123']")
```

--------------------------------

### Checking if Response is from Service Worker

Source: https://docs.stagehand.dev/v3/references/response

Determines if the response was served from a Service Worker's fetch handler. This is a synchronous operation.

```typescript
response.fromServiceWorker(): boolean
```

--------------------------------

### Stagehand v3 Initialization and Page Access (TypeScript)

Source: https://docs.stagehand.dev/v3/migrations/v2

Demonstrates how to access the page object in Stagehand v3 using the Context API or by awaiting the active page, as direct `stagehand.page` is no longer supported. This resolves 'Cannot find property 'page' on Stagehand instance' errors.

```typescript
// Use context API (recommended)
const page = stagehand.context.pages()[0];

// Or grab the active page
const page = await stagehand.context.awaitActivePage();
```

--------------------------------

### Example Response from observe()

Source: https://docs.stagehand.dev/v3/references/observe

Provides an example JSON output from the observe() method, illustrating the structure of the returned array of Action objects. This demonstrates how discovered elements are represented with their selectors, descriptions, and suggested interaction methods.

```json
[
  {
    "selector": "/html/body/div[1]/header/nav/button[1]",
    "description": "Login button in the navigation bar",
    "method": "click",
    "arguments": []
  },
  {
    "selector": "/html/body/main/form/input[1]",
    "description": "Email input field in the login form",
    "method": "fill",
    "arguments": []
  }
]
```

--------------------------------

### Subsequent Runs with Cached Mode in Stagehand

Source: https://docs.stagehand.dev/v3/best-practices/deterministic-agent

Demonstrates how to run a Stagehand script in cached mode for faster execution on subsequent runs. It initializes Stagehand with a cache directory, performs an agent action, and logs the execution time, highlighting performance improvements. Dependencies include '@browserbasehq/stagehand'.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "BROWSERBASE",
  cacheDir: "cache/github-search" // Same cache directory
});

await stagehand.init();
const page = stagehand.context.pages()[0];

await page.goto("https://github.com");

const agent = stagehand.agent({
  cua: true,
  model: {
    modelName: "google/gemini-2.5-computer-use-preview-10-2025",
    apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY
  },
  systemPrompt: "You are a helpful assistant that can use a web browser.",
});

console.log("Subsequent run: Using cached actions...");
const startTime = Date.now();

const result = await agent.execute({
  instruction: "Search for 'stagehand' and click the first repository result",
  maxSteps: 10
});

const duration = Date.now() - startTime;
console.log(`Subsequent run completed in ${duration}ms`);
console.log(`Actions: ${result.actions.length}`);
console.log(`Status: ${result.success}`);

await stagehand.close();

// Output (example):
// Subsequent run completed in 2500ms  ← 10x faster!
// Actions: 8
// Status: true
```

--------------------------------

### Multi Browserbase Stagehand Session List

Source: https://docs.stagehand.dev/v2/integrations/mcp/tools

Lists all currently active Stagehand browser sessions, providing detailed metadata for each session.

```APIDOC
## multi_browserbase_stagehand_session_list

### Description
List all currently active Stagehand browser sessions with detailed metadata.

### Method
POST

### Endpoint
/multi_browserbase_stagehand_session_list

### Parameters
(No input parameters required)

### Request Example
```json
{
  "message": "list all sessions"
}
```

### Response
#### Success Response (200)
- **sessions** (array) - An array of session objects, each containing details like sessionId, name, status, etc.

#### Response Example
```json
{
  "sessions": [
    {
      "sessionId": "session-abc123def456",
      "name": "data-scraping-session",
      "status": "active"
    },
    {
      "sessionId": "session-xyz789uvw012",
      "name": "login-flow",
      "status": "active"
    }
  ]
}
```
```

--------------------------------

### Perform Actions with Stagehand `act`

Source: https://docs.stagehand.dev/v2/first-steps/ai-rules

Executes actions on web pages using natural language instructions. Supports direct string instructions and structured actions with variable substitution for dynamic data entry. Best practices include atomic and specific actions.

```typescript
await page.act("Click the sign in button");
```

```typescript
await page.act({
  action: `Enter the following information:
      Name: %name%
      Email: %email%
      Phone: %phone%`,
  variables: {
    name: "John Doe",
    email: "john@example.com", 
    phone: "+1-555-0123"
  }
});
```

--------------------------------

### Stagehand act() Method Signatures and Interfaces (TypeScript)

Source: https://docs.stagehand.dev/v3/references/act

Demonstrates the various ways to call the `stagehand.act()` method in TypeScript, including using string instructions, predefined actions, or instructions with options. It also defines the necessary interfaces for `Action`, `ActOptions`, and `ModelConfiguration`.

```typescript
await stagehand.act(instruction: string): Promise<ActResult>

await stagehand.act(action: Action): Promise<ActResult>

await stagehand.act(instruction: string, options: ActOptions): Promise<ActResult>
```

```typescript
interface Action {
  selector: string;
  description: string;
  method: string;
  arguments: string[];
}
```

```typescript
interface ActOptions {
  model?: ModelConfiguration;
  variables?: Record<string, string>;
  timeout?: number;
  page?: PlaywrightPage | PuppeteerPage | PatchrightPage | Page;
}

type ModelConfiguration =
  | string
  | {
      modelName: string;
      apiKey?: string;
      baseURL?: string;
    };
```

--------------------------------

### Stagehand Data Extraction and Storage Example (Node.js)

Source: https://docs.stagehand.dev/best-practices/mcp-integrations

This code snippet shows how to set up a Stagehand agent for data extraction from websites and storing it in a database using a provided Supabase client. The agent's system prompt guides it to utilize database tools effectively.

```javascript
const supabaseClient = await connectToMCPServer(/* config */);

const agent = stagehand.agent({
  integrations: [supabaseClient],
  systemPrompt: `Extract data from websites and store it using available database tools.`
});

await agent.execute("Extract all restaurant information from this directory and save it to the database");

```

--------------------------------

### Browserbase Stagehand Get All URLs

Source: https://docs.stagehand.dev/v2/integrations/mcp/tools

Retrieves the current URLs of all active browser sessions, returning a mapping of session IDs to their URLs.

```APIDOC
## browserbase_stagehand_get_all_urls

### Description
Get current URLs of all active browser sessions.

### Method
POST

### Endpoint
/browserbase_stagehand_get_all_urls

### Parameters
(No input parameters required)

### Request Example
```json
{
  "message": "get all session urls"
}
```

### Response
#### Success Response (200)
- **sessionUrls** (object) - Mapping of session IDs to their current URLs in JSON format

#### Response Example
```json
{
  "sessionUrls": {
    "session-123": "https://example.com/page1",
    "session-456": "https://anothersite.org/home"
  }
}
```
```

--------------------------------

### Basic Stagehand Element Discovery and Action

Source: https://docs.stagehand.dev/v3/references/observe

Demonstrates initializing Stagehand, navigating to a page, and discovering/interacting with UI elements like buttons and form fields using natural language prompts. It shows how to select and act on found elements.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

// Initialize with Browserbase (API key and project ID from environment variables)
// Set BROWSERBASE_API_KEY and BROWSERBASE_PROJECT_ID in your environment
const stagehand = new Stagehand({ env: "BROWSERBASE" });
await stagehand.init();
const page = stagehand.context.pages()[0];

await page.goto("https://example.com");

// Basic element discovery
const buttons = await stagehand.observe("find all clickable buttons");
const formFields = await stagehand.observe("locate form input fields");

// Working with results
const [loginButton] = await stagehand.observe("find the login button");
if (loginButton) {
  console.log("Found:", loginButton.description);
  console.log("Selector:", loginButton.selector);
  await stagehand.act(loginButton); // Execute the action
}
```

--------------------------------

### Advanced Stagehand Configuration with Fingerprinting and User Metadata (Python)

Source: https://docs.stagehand.dev/v2/configuration/browser

Provides an advanced configuration for Stagehand in Python, specifying session timeouts, keep-alive, intricate browser fingerprinting options, and user metadata. It also configures ad blocking, captcha solving, and session recording. API key and project ID are sourced from environment variables.

```python
stagehand = Stagehand(
    env="BROWSERBASE",
    api_key=os.getenv("BROWSERBASE_API_KEY"),
    project_id=os.getenv("BROWSERBASE_PROJECT_ID"),
    browserbase_session_create_params={
        "project_id": os.getenv("BROWSERBASE_PROJECT_ID"),
        "proxies": True,
        "region": "us-west-2",
        "timeout": 3600,  # 1 hour session timeout
        "keep_alive": True,  # Available on Startup plan
        "browser_settings": {
            "advanced_stealth": False,  # this is a Scale Plan feature - reach out to support@browserbase.com to enable
            "block_ads": True,
            "solve_captchas": True,
            "record_session": False,
            "viewport": {
                "width": 1920,
                "height": 1080,
            },
            "fingerprint": {
                "browsers": ["chrome", "edge"],
                "devices": ["desktop"],
                "operating_systems": ["windows", "macos"],
                "locales": ["en-US", "en-GB"],
                "http_version": 2,
            },
        },
        "user_metadata": {
            "user_id": "automation-user-123",
            "environment": "production",
        },
    },
)
```

--------------------------------

### Extract Data with Zod Schema (TypeScript)

Source: https://docs.stagehand.dev/v3/basics/extract

This example shows how to use `extract()` with a Zod schema to define the structure of the expected output. This ensures the returned data conforms to the specified types and fields, such as extracting product name, price, and stock status.

```typescript
const result = await stagehand.extract(
  "extract product details",
  z.object({
    name: z.string(),
    price: z.number(),
    inStock: z.boolean()
  })
);
```

--------------------------------

### Monitor Local Resource Usage (Python)

Source: https://docs.stagehand.dev/v2/configuration/observability

This Python code snippet shows how to monitor CPU and memory usage locally using the 'psutil' library. It utilizes threading to collect data concurrently and provides summary statistics. This monitor is designed for local execution within a Stagehand setup.

```python
import psutil
import time
from typing import List
from stagehand import Stagehand

class LocalResourceMonitor:
    def __init__(self):
        self.cpu_usage: List[float] = []
        self.memory_usage: List[float] = []
        self.monitoring = False
    
    def start_monitoring(self):
        self.monitoring = True
        import threading
        
        def monitor_resources():
            while self.monitoring:
                # Track CPU and memory usage
                cpu_percent = psutil.cpu_percent(interval=1)
                memory_info = psutil.virtual_memory()
                
                self.cpu_usage.append(cpu_percent)
                self.memory_usage.append(memory_info.percent)
                
                time.sleep(1)
        
        thread = threading.Thread(target=monitor_resources)
        thread.daemon = True
        thread.start()
        return thread
    
    def stop_monitoring(self):
        self.monitoring = False
    
    def get_resource_summary(self):
        if not self.cpu_usage or not self.memory_usage:
            return {'error': 'No monitoring data collected'}
        
        return {
            'avg_cpu_usage': sum(self.cpu_usage) / len(self.cpu_usage),
            'peak_cpu_usage': max(self.cpu_usage),
            'avg_memory_usage': sum(self.memory_usage) / len(self.memory_usage),
            'peak_memory_usage': max(self.memory_usage),
            'total_data_points': len(self.cpu_usage)
        }

monitor = LocalResourceMonitor()
monitor.start_monitoring()

stagehand = Stagehand(env="LOCAL")

# ... run automation

monitor.stop_monitoring()
print('Resource Usage:', monitor.get_resource_summary())
```

--------------------------------

### Initialize Stagehand Instance

Source: https://docs.stagehand.dev/integrations/langchain/configuration

Creates a Stagehand instance, configuring it for either local development or production with Browserbase. Options include environment, verbosity, and caching.

```javascript
import { Stagehand } from "@browserbasehq/stagehand";

// For local development
const stagehand = new Stagehand({
    env: "LOCAL",
    verbose: 2,
    enableCaching: false,
});

// For production with Browserbase
const stagehand = new Stagehand({
    env: "BROWSERBASE",
    verbose: 1,
    enableCaching: true,
});

```

--------------------------------

### Access Stagehand Pages

Source: https://docs.stagehand.dev/v3/references/stagehand

Provides access to browser pages managed by Stagehand. You can retrieve the first page, the active page, or create a new page for automation tasks.

```typescript
// Get the first page (created automatically on init)
const page = stagehand.context.pages()[0];

// Or get the active page
const activePage = stagehand.context.activePage();

// Create a new page
const newPage = await stagehand.context.newPage();
```

--------------------------------

### Targeted Extract with Selector and Zod Schema (TypeScript)

Source: https://docs.stagehand.dev/v3/basics/extract

This snippet demonstrates targeted extraction using a selector (XPath or CSS) in conjunction with a Zod schema. It focuses the extraction on a specific part of the page, like a table, to extract structured data such as row values, optimizing token usage and improving accuracy.

```typescript
const tableData = await stagehand.extract(
  "Extract the values of the third row",
  z.object({
    values: z.array(z.string())
  }),
  {
    // xPath or CSS selector
    selector: "xpath=/html/body/div/table/"
  }
);
```

--------------------------------

### Element Discovery and Interaction with Stagehand

Source: https://docs.stagehand.dev/v2/references/observe

Demonstrates how to discover UI elements on a web page using basic and advanced instructions, including configuring model names and timeouts. It also shows how to process results, filter elements, and search within iframes.

```typescript
// Basic element discovery
  const buttons = await page.observe("find all clickable buttons");
  const formFields = await page.observe("locate form input fields");

  // Advanced configuration
  const elements = await page.observe({
    instruction: "find important call-to-action buttons",
    modelName: "gpt-4.1-mini",
    domSettleTimeoutMs: 45000,
    drawOverlay: true
  });

  // Working with results
  const [loginButton] = await page.observe("find the login button");
  if (loginButton) {
    console.log("Found:", loginButton.description);
    console.log("Selector:", loginButton.selector);
    await page.act(loginButton); // Execute the action
  }

  // Filter results
  const submitButtons = await page.observe("find all submit buttons");
  const primarySubmit = submitButtons.find(btn => 
    btn.description.toLowerCase().includes('primary')
  );

  // Iframe search
  const iframeElements = await page.observe({
    instruction: "find form fields inside the iframe",
    iframes: true
  });
```

```python
# Basic element discovery
  buttons = await page.observe("find all clickable buttons")
  form_fields = await page.observe("locate the form fields")

  # Advanced configuration  
  elements = await page.observe(
      instruction="find important call-to-action buttons",
      model_name="gpt-4.1-mini",
      dom_settle_timeout_ms=45000
  )

  # Working with results
  login_buttons = await page.observe("find the login button")
  if login_buttons:
      button = login_buttons[0]
      print("Found:", button.description)
      print("Selector:", button.selector)
      await page.act(button)  # Execute the action

  # Filter results
  submit_buttons = await page.observe("find all submit buttons")
  primary_submit = next((
      btn for btn in submit_buttons 
      if 'primary' in btn.description.lower()
  ), None)

  # Iframe search
  iframe_elements = await page.observe(
      instruction="find the form fields inside the iframe",
      iframes=True
  )
```

--------------------------------

### Automatic Multitab Navigation and Extraction

Source: https://docs.stagehand.dev/v2/best-practices/using-multiple-tabs

This snippet demonstrates Stagehand's automatic adaptation to multitab workflows. The `stagehand.page` object dynamically points to the most recent tab, allowing seamless interaction and data extraction without manual tab switching. No external dependencies are required beyond the Stagehand library.

```typescript
const page = stagehand.page;
await page.goto("https://example.com");
await page.act("click the button that opens a new tab");
// page now automatically points to the new tab
await page.extract("get data from new tab");
```

```python
page = stagehand.page
await page.goto("https://example.com")
await page.act("click the button that opens a new tab")
# page now automatically points to the new tab
await page.extract("get data from new tab")
```

--------------------------------

### Initialize Stagehand Python with default settings

Source: https://docs.stagehand.dev/v3/first-steps/ai-rules

Initializes the Stagehand Python environment. This setup is required before using Stagehand's automation features like `act`, `extract`, or `observe`. It ensures the browser context and necessary components are ready for use. Dependencies: stagehand-python library.

```python
# Assuming stagehand and StagehandConfig are imported
stagehand.init()
# or with specific config
# from stagehand.config import StagehandConfig
# config = StagehandConfig(...)
# stagehand.init(config=config)
```

--------------------------------

### Basic Local Environment Setup for Stagehand (TypeScript, Python)

Source: https://docs.stagehand.dev/v2/configuration/browser

Initializes Stagehand to run in a local environment, managing browsers directly on the machine. This setup is ideal for development and debugging scenarios where direct control over browser instances is needed. The `env` parameter must be set to 'LOCAL'.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "LOCAL"
});
  
await stagehand.init();
console.log("Session ID:", stagehand.sessionId);
```

```python
from stagehand import Stagehand

stagehand = Stagehand(
    env="LOCAL"
)

await stagehand.init()
print(f"Session ID: {stagehand.session_id}")
```

--------------------------------

### Create Default Stagehand Agent (TypeScript)

Source: https://docs.stagehand.dev/v2/basics/agent

Illustrates creating a default Stagehand agent in TypeScript without specifying a provider, allowing it to use any LLM or model. Note: This functionality is currently TypeScript-only.

```typescript
const agent = stagehand.agent();
await agent.execute("apply for a job at Browserbase")
```

--------------------------------

### Perform Atomic Actions on a Web Page (Python)

Source: https://docs.stagehand.dev/v2/first-steps/ai-rules

Illustrates how to interact with web page elements using the `page.act()` method. It covers single actions like clicking and entering text, as well as dynamic form filling with variables. Best practices emphasize atomic and specific instructions.

```python
await page.act("Click the sign in button")
```

```python
await page.act(
    "Enter the following information: Name: John Doe, Email: john@example.com"
)
```

--------------------------------

### Access Stagehand Browser Context

Source: https://docs.stagehand.dev/v3/references/stagehand

Provides access to the browser context for managing multiple pages and setting the active page. Methods include `newPage()`, `pages()`, and `setActivePage()`.

```typescript
const context = stagehand.context;
```

--------------------------------

### Connect to Existing Local Browser (Python)

Source: https://docs.stagehand.dev/v2/configuration/browser

Connect Stagehand to an already running local Chrome/Chromium browser instance using its CDP URL in Python. This enables automation of your current browser session, including its tabs and extensions. Requires the Stagehand library.

```python
from stagehand import Stagehand

stagehand = Stagehand(
    env="LOCAL",
    local_browser_launch_options={
      cdp_url="http://localhost:9222"
    }
)

await stagehand.init()
```

--------------------------------

### User Interaction with Stagehand

Source: https://docs.stagehand.dev/v3/references/page

Demonstrates common user interaction methods such as clicking at specific coordinates, double-clicking, typing text with and without delays, and interacting with elements using locators.

```typescript
// Click at coordinates
await page.click(100, 200);

// Double click
await page.click(100, 200, { clickCount: 2 });

// Type text
await page.type("Hello, World!");

// Type with delay between keystrokes
await page.type("Slow typing", { delay: 100 });

// Use locator for element interaction
const button = page.locator("button.submit");
await button.click();
```

--------------------------------

### Create Shared Browser Session with Browserbase SDK

Source: https://docs.stagehand.dev/v3/integrations/selenium

Uses the Browserbase SDK to create a shared browser session. This session ID will be used by both Stagehand and Selenium to connect to the same browser instance. Requires Browserbase API key and Project ID environment variables.

```typescript
import http from "http";
import { Builder, Key } from "selenium-webdriver";
import Browserbase from "@browserbasehq/sdk";
import { Stagehand } from "@browserbasehq/stagehand";

const bb = new Browserbase({
  apiKey: process.env.BROWSERBASE_API_KEY,
});

// Create shared session
const session = await bb.sessions.create({
  projectId: process.env.BROWSERBASE_PROJECT_ID,
});

console.log("Session created:", session.id);
```

--------------------------------

### Configure Stagehand Agent with a First-Class Model (TypeScript)

Source: https://docs.stagehand.dev/v3/configuration/models

This code demonstrates how to configure the Stagehand agent to use a standard first-class model, such as Gemini. It shows how to specify the model directly in the `agent()` method, and notes that the relevant API key is auto-loaded.

```typescript
const agent = stagehand.agent({
  model: "google/gemini-2.5-pro",
  // GOOGLE_GENERATIVE_AI_API_KEY is auto-loaded from .env
  // ... other agent options
});
```

--------------------------------

### Stagehand Performance Comparison: Without Caching

Source: https://docs.stagehand.dev/best-practices/deterministic-agent

Illustrates the performance characteristics of a Stagehand agent execution without any caching mechanism enabled. This serves as a baseline for comparison, showing longer execution times and token consumption.

```javascript
const stagehand = new Stagehand({ env: "BROWSERBASE" });
// No cacheDir specified

const result = await agent.execute({
  instruction: "Complete workflow",
  maxSteps: 10
});

// Every run: ~20-30 seconds, ~50,000 tokens
```

--------------------------------

### Scoped Data Extraction using Stagehand

Source: https://docs.stagehand.dev/v3/references/extract

This example shows how to perform data extraction from a specific section of a web page using a CSS selector. The `stagehand.extract` function is called with a prompt, a Zod schema, and an options object specifying the `selector` for the desired section. This is useful for targeting content within a particular div or element.

```typescript
import { z } from 'zod';

const ProductSchema = z.object({
  name: z.string(),
  price: z.number(),
  description: z.string()
});

// Extract from specific page section with v3 API
const data = await stagehand.extract(
  "extract product info from this section",
  ProductSchema,
  { selector: "/html/body/div/div" } 
);
```

--------------------------------

### Create Agent Instance (TypeScript)

Source: https://docs.stagehand.dev/v3/references/agent

Demonstrates how to create an agent instance using the stagehand.agent() method. The `AgentConfig` interface allows for customization of system prompts, integrations, tools, models, and execution models. The `AgentInstance` interface provides the `execute` method for agent operations.

```typescript
const agent = stagehand.agent(config?: AgentConfig): AgentInstance
```

```typescript
interface AgentConfig {
  systemPrompt?: string;
  integrations?: (Client | string)[];
  tools?: ToolSet;
  cua?: boolean;
  model?: string | AgentModelConfig<string>;
  executionModel?: string | AgentModelConfig<string>;
}

type AgentModelConfig<TModelName extends string = string> = {
  modelName: TModelName;
} & Record<string, unknown>;

interface AgentInstance {
  execute: (instructionOrOptions: string | AgentExecuteOptions) => Promise<AgentResult>;
}
```

--------------------------------

### Advanced Page Action Configuration with act()

Source: https://docs.stagehand.dev/v2/basics/act

Demonstrates advanced configuration options for the `act()` function, including specifying the model, API key, iframe searching, and timeouts. This allows for more control over the action execution, especially for complex or dynamic web pages.

```typescript
// Dynamic food search with advanced options
const foodItem = "organic quinoa";

await page.act({
  action: "Type %foodItem% in the search box and press enter",
  variables: {
    foodItem: foodItem
  },
  modelName: "google/gemini-2.5-pro",
  modelClientOptions: {
    modelApiKey: process.env.GOOGLE_API_KEY,
  },
  iframes: true, // Search within iframes if needed
  domSettleTimeoutMs: 45000, // Wait longer for dynamic content
  timeoutMs: 60000 // Extended timeout for slow-loading forms
});
```

--------------------------------

### Track Local Automation Performance with Stagehand

Source: https://docs.stagehand.dev/configuration/observability

Initializes Stagehand for local environment monitoring with verbose logging enabled. It captures initial performance metrics, performs automation tasks, and then logs a summary including execution time, token usage, inference time, and tokens per second. Requires the `DataSchema` to be defined elsewhere.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "LOCAL",
  verbose: 1, // Monitor performance without debug noise
});

await stagehand.init();

// Track local automation metrics
const startTime = Date.now();
const initialMetrics = await stagehand.metrics;

// ... perform automation tasks
const page = stagehand.context.pages()[0];
await page.goto("https://example.com");
await stagehand.act("click button");
await stagehand.extract({ instruction: "get data", schema: DataSchema });

const finalMetrics = await stagehand.metrics;
const executionTime = Date.now() - startTime;

console.log('Local Performance Summary:', {
  executionTime: `${executionTime}ms`,
  totalTokens: finalMetrics.totalPromptTokens + finalMetrics.totalCompletionTokens,
  totalInferenceTime: `${finalMetrics.totalInferenceTimeMs}ms`,
  tokensPerSecond: ((finalMetrics.totalPromptTokens + finalMetrics.totalCompletionTokens) / (executionTime / 1000)).toFixed(2)
});


```

--------------------------------

### Stagehand v3 Agent with Multi-Page Support

Source: https://docs.stagehand.dev/v3/migrations/v2

Demonstrates how to initialize a Stagehand v3 agent and execute instructions on a specific page. This allows for targeted operations within a multi-page environment.

```typescript
const page1 = stagehand.context.pages()[0]
const page2 = await stagehand.context.newPage();

const agent = stagehand.agent({
  model: "google/gemini-2.5-computer-use-preview-10-2025"
});

// Execute on specific page
await page2.goto("https://example.com/dashboard");
const result = await agent.execute({
  instruction: "Export the data table",
  page: page2  // Operate on page2 instead of default page
});
```

--------------------------------

### Provide Specific Instructions for Agent Execution in Stagehand

Source: https://docs.stagehand.dev/basics/agent

Improve agent task completion accuracy by providing detailed and specific instructions. The example shows a specific request for Italian restaurants with defined criteria (location, operating hours, seating options), contrasting with a vague request.

```typescript
await agent.execute("Find Italian restaurants in Brooklyn that are open after 10pm and have outdoor seating");

```

--------------------------------

### Enable Automatic Action Caching with cacheDir

Source: https://docs.stagehand.dev/v3/basics/act

Illustrates how to enable automatic action caching by providing a `cacheDir` option during Stagehand initialization. This caches actions on the first run, allowing subsequent runs to reuse cached results without LLM calls, thus reducing costs and improving performance.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

// Enable caching by specifying a cache directory
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  cacheDir: "act-cache" // Actions are automatically cached here
});

await stagehand.init();
const page = stagehand.context.pages()[0];

// First run - makes LLM call and caches the action
await stagehand.act("click the login button");
```

--------------------------------

### Enable Advanced Stealth Mode (JSON)

Source: https://docs.stagehand.dev/v3/integrations/mcp/configuration

Activate advanced anti-detection features for improved stealth browsing using Browserbase. This configuration requires a Scale Plan and includes the command to enable advanced stealth along with environment variables.

```json
{
  "mcpServers": {
    "browserbase": {
      "command": "npx",
      "args": ["@browserbasehq/mcp-server-browserbase", "--advancedStealth"],
      "env": {
        "BROWSERBASE_API_KEY": "your_api_key",
        "BROWSERBASE_PROJECT_ID": "your_project_id",
        "GEMINI_API_KEY": "your_gemini_api_key"
      }
    }
  }
}
```

--------------------------------

### Metrics API

Source: https://docs.stagehand.dev/v3/migrations/v2

Details the changes to the Metrics API in Stagehand v3, noting its asynchronous nature.

```APIDOC
## Metrics API

### Description
In Stagehand v3, the Metrics API is now asynchronous and returns a promise.

### Method
Not applicable (Code Example)

### Endpoint
Not applicable (Code Example)

### Parameters
(Not applicable for this code example)

### Request Example
```typescript
// Stagehand v3
const metrics = await stagehand.metrics;
```

### Response
#### Success Response (200)
(Returns a promise that resolves to the metrics data)

#### Response Example
(Example response will vary based on metrics data)
```

--------------------------------

### Browserbase Stagehand Act

Source: https://docs.stagehand.dev/v2/integrations/mcp/tools

Performs a specified action on the web page using natural language instructions. This allows for flexible interaction with web elements.

```APIDOC
## browserbase_stagehand_act

### Description
Perform an action on the web page using natural language.

### Method
POST

### Endpoint
/browserbase_stagehand_act

### Parameters
#### Request Body
- **action** (string) - Required - The action to perform (e.g., "click the login button", "fill form field")

### Request Example
```json
{
  "action": "click the submit button"
}
```

### Response
#### Success Response (200)
(No specific response fields defined in the source, typically an acknowledgement of action)

#### Response Example
```json
{
  "status": "success"
}
```
```

--------------------------------

### Stagehand with Variables

Source: https://docs.stagehand.dev/v3/references/act

Illustrates how to use variables within Stagehand actions for dynamic input.

```APIDOC
## Stagehand with Variables

### Description
This example demonstrates how to pass variables to the `stagehand.act()` method, allowing for dynamic input into web forms or other interactive elements. These variables are not shared with LLM providers.

### Method
Not Applicable (Code Example)

### Endpoint
Not Applicable (Code Example)

### Parameters
Not Applicable (Code Example)

### Request Example
Not Applicable (Code Example)

### Response
Not Applicable (Code Example)

### Code Example
```typescript
// Variables are NOT shared with LLM providers
await stagehand.act("type %username% into the email field", {
  variables: { username: "user@example.com" }
});

await stagehand.act("type %password% into the password field", {
  variables: { password: process.env.USER_PASSWORD }
});

await stagehand.act("click the login button");
```
```

--------------------------------

### Count Matching Elements

Source: https://docs.stagehand.dev/v3/references/locator

Returns the total number of elements that match a given selector. This is a synchronous operation and returns a promise that resolves to a number.

```typescript
await locator.count(): Promise<number>
```

--------------------------------

### Get Element's HTML Content (innerHtml)

Source: https://docs.stagehand.dev/v3/references/locator

Retrieves the HTML content of an element, including all its descendants. This method is asynchronous and returns a promise that resolves to a string.

```typescript
await locator.innerHtml(): Promise<string>
```

--------------------------------

### multi_browserbase_stagehand_extract_session

Source: https://docs.stagehand.dev/v2/integrations/mcp/tools

Extract structured information from a specific browser session. Requires a session ID and an instruction for extraction.

```APIDOC
## multi_browserbase_stagehand_extract_session

### Description
Extract structured information from a specific browser session.

### Method
POST

### Endpoint
/websites/stagehand_dev/multi_browserbase_stagehand_extract_session

### Parameters
#### Path Parameters
- **sessionId** (string) - Required - The session ID to use
- **instruction** (string) - Required - What to extract from the page

### Request Body
```json
{
  "sessionId": "string",
  "instruction": "string"
}
```

### Response
#### Success Response (200)
- **data** (object) - The extracted structured information.

#### Response Example
```json
{
  "data": {}
}
```
```

--------------------------------

### Configure Stagehand Options

Source: https://docs.stagehand.dev/v2/first-steps/ai-rules

Defines the configuration options for initializing Stagehand. This includes environment settings, API keys, and various feature toggles for browser automation. Dependencies include environment variables for API keys.

```typescript
const StagehandConfig = {
  env: "BROWSERBASE" | "LOCAL", // Environment to run in
  apiKey: process.env.BROWSERBASE_API_KEY, // Browserbase API key
  projectId: process.env.BROWSERBASE_PROJECT_ID, // Browserbase project ID
  debugDom: true, // Enable DOM debugging features
  headless: false, // Run browser in headless mode
  domSettleTimeoutMs: 30_000, // Timeout for DOM to settle
  enableCaching: true, // Enable action caching
  modelName: "gpt-4o", // AI model to use
  modelClientOptions: {
    apiKey: process.env.OPENAI_API_KEY, // OpenAI API key
  },
};

```

--------------------------------

### Extract API Reference

Source: https://docs.stagehand.dev/v3/references/extract

This section provides a comprehensive reference for the extract() method, detailing its various signatures, parameters, and response types for extracting structured data from web pages.

```APIDOC
## POST /websites/stagehand_dev/extract

### Description
Extracts structured data from a web page using natural language instructions or a predefined schema. Supports advanced options for model configuration, timeouts, and targeting specific page elements.

### Method
POST

### Endpoint
/websites/stagehand_dev/extract

### Parameters
#### Request Body
- **instruction** (string) - Optional - Natural language description of what data to extract. If omitted with no schema, returns raw page text.
- **schema** (ZodTypeAny) - Optional - Zod schema defining the structure of data to extract. Ensures type safety and validation. The return type is automatically inferred from the schema.
- **model** (ModelConfiguration) - Optional - Configure the AI model to use for this action. Can be either a string in the format "provider/model" (e.g., "openai/gpt-5", "google/gemini-2.5-flash") or an object with detailed configuration. The object can include:
  - **modelName** (string) - Required - The model name (e.g., "anthropic/claude-sonnet-4-5", "google/gemini-2.5-flash").
  - **apiKey** (string) - Optional - API key for the model provider (overrides default).
  - **baseURL** (string) - Optional - Base URL for the API endpoint (for custom endpoints or proxies).
- **timeout** (number) - Optional - Maximum time in milliseconds to wait for the extraction to complete. Default varies by configuration.
- **selector** (string) - Optional - Optional selector (XPath, CSS selector, etc.) to limit extraction scope to a specific part of the page. Reduces token usage and improves accuracy.
- **page** (PlaywrightPage | PuppeteerPage | PatchrightPage | Page) - Optional - Specify which page to perform the extraction on. Supports multiple browser automation libraries: Playwright, Puppeteer, Patchright, Stagehand Page. If not specified, defaults to the current "active" page.

### Request Example
```json
{
  "instruction": "Extract the main title and the first paragraph of the article.",
  "schema": {
    "type": "object",
    "properties": {
      "title": {"type": "string"},
      "firstParagraph": {"type": "string"}
    }
  },
  "model": "openai/gpt-4o",
  "timeout": 60000,
  "selector": "article.content"
}
```

### Response
#### Success Response (200)
- **extraction** (string) - Extracted string data when no schema is provided.
- **pageText** (string) - Raw page content when no parameters are provided.
- **[inferred_schema_type]** - The extracted data, typed according to the provided Zod schema.

#### Response Example (with schema)
```json
{
  "title": "Example Article Title",
  "firstParagraph": "This is the first paragraph of the example article..."
}
```

#### Response Example (string only)
```json
{
  "extraction": "Extracted information as a string."
}
```

#### Response Example (no parameters)
```json
{
  "pageText": "<html>...</html>"
}
```

### Notes
- Iframe and Shadow DOM interactions are supported out of the box. Stagehand automatically handles iframe traversal and shadow DOM elements without requiring additional configuration or flags.
```

--------------------------------

### Monitor Local Resource Usage (TypeScript)

Source: https://docs.stagehand.dev/v2/configuration/observability

This TypeScript code snippet demonstrates how to monitor CPU and memory usage locally using the 'os' and 'perf_hooks' modules. It collects data at intervals and provides a summary of average and peak usage. It is intended for use within a Stagehand local environment.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";
import * as os from 'os';
import { performance } from 'perf_hooks';

class LocalResourceMonitor {
  private cpuUsage: number[] = [];
  private memoryUsage: number[] = [];
  
  startMonitoring() {
    const interval = setInterval(() => {
      // Track system resources
      const memUsage = process.memoryUsage();
      this.memoryUsage.push(memUsage.heapUsed / 1024 / 1024); // MB
      
      // Track CPU (simplified)
      const loadAvg = os.loadavg()[0];
      this.cpuUsage.push(loadAvg);
    }, 1000);
    
    return interval;
  }
  
  getResourceSummary() {
    return {
      avgMemoryUsage: this.memoryUsage.reduce((a, b) => a + b, 0) / this.memoryUsage.length,
      peakMemoryUsage: Math.max(...this.memoryUsage),
      avgCpuLoad: this.cpuUsage.reduce((a, b) => a + b, 0) / this.cpuUsage.length,
      totalDataPoints: this.cpuUsage.length
    };
  }
}

const monitor = new LocalResourceMonitor();
const interval = monitor.startMonitoring();

const stagehand = new Stagehand({ env: "LOCAL" });

// ... run automation

clearInterval(interval);
console.log('Resource Usage:', monitor.getResourceSummary());
```

--------------------------------

### Customize Local Browser Launch Options (Python)

Source: https://docs.stagehand.dev/v2/configuration/browser

Configure advanced options for launching a local browser instance with Stagehand in Python, including headless mode, developer tools, viewport size, and custom arguments. Requires the Stagehand library.

```python
from stagehand import Stagehand

stagehand = Stagehand(
    env="LOCAL",
    headless=False,  # Show browser window
    local_browser_launch_options={
        "devtools": True,  # Open developer tools
        "viewport": {"width": 1280, "height": 720},
        "executable_path": "/opt/google/chrome/chrome",  # Custom Chrome path
        "args": [
            "--no-sandbox",
            "--disable-setuid-sandbox",
            "--disable-web-security",
            "--allow-running-insecure-content",
        ],
        "env": {
            "NODE_ENV": "development",
            "DEBUG": "true",
        },
    },
)

await stagehand.init()
```

--------------------------------

### Validate with Observe Before Stagehand Extraction

Source: https://docs.stagehand.dev/v3/basics/extract

Improves extraction consistency by first using `stagehand.observe()` to analyze the page structure and identify target elements. This is followed by a more specific `stagehand.extract()` call, guided by detailed schema descriptions, ensuring accurate data retrieval. This method helps in understanding the DOM before extraction.

```typescript
// First observe to understand the page structure
const elements = await stagehand.observe("find all product listings");
console.log("Found elements:", elements.map(e => e.description));

// Then extract with specific targeting
const products = await stagehand.extract(
  "extract name and price from each product listing shown on the page",
  z.array(z.object({
    name: z.string().describe("the product title or name"),
    price: z.string().describe("the price as displayed, including currency")
  }))
);
```

--------------------------------

### Navigate and Observe Element with observe()

Source: https://docs.stagehand.dev/basics/observe

This example shows how to navigate to a specific URL using a page object and then use observe() to find an element described by an instruction. It highlights the discovery of actionable elements after page navigation.

```javascript
const page = stagehand.context.pages()[0];
await page.goto("https://example.com");
const actions = await stagehand.observe("find the learn more button");
```

--------------------------------

### Discover and Execute Actions with observe() and act()

Source: https://docs.stagehand.dev/v2/basics/act

Use the `observe()` function to identify potential actions on a web page based on instructions. The returned action can then be directly passed to `act()` for execution. This ensures reliable interaction with web elements.

```typescript
const [action] = await page.observe("click the login button");

if (action) {
  await page.act(action);
}
```

```python
results = await page.observe("click the login button")

if results:
    await page.act(results[0])
```

--------------------------------

### Initialize Stagehand Constructor in TypeScript

Source: https://docs.stagehand.dev/v2/references/stagehand

Demonstrates how to initialize the Stagehand client in a TypeScript environment. It requires specifying the environment and optionally an API key, project ID, and other configuration settings. The `init()` method must be called to establish the connection.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "BROWSERBASE",
  // ... other options
});
await stagehand.init();
```

--------------------------------

### multi_browserbase_stagehand_get_url_session

Source: https://docs.stagehand.dev/v2/integrations/mcp/tools

Get the current URL of a specific browser session. Requires a session ID.

```APIDOC
## multi_browserbase_stagehand_get_url_session

### Description
Get the current URL of a specific browser session.

### Method
GET

### Endpoint
/websites/stagehand_dev/multi_browserbase_stagehand_get_url_session

### Parameters
#### Query Parameters
- **sessionId** (string) - Required - The session ID to use

### Response
#### Success Response (200)
- **url** (string) - Complete URL including protocol, domain, path, and any query parameters or fragments.

#### Response Example
```json
{
  "url": "https://www.example.com/path?query=value#fragment"
}
```
```

--------------------------------

### Extract Data from Multiple Web Pages

Source: https://docs.stagehand.dev/v3/references/extract

This example demonstrates how to extract data from multiple web pages using Stagehand. It shows how to access existing pages and create new ones, then extract specific information (like titles) from each page using a Zod schema. This is useful for processing content across different web resources.

```typescript
import {
  z
} from 'zod';

const page1 = stagehand.context.pages()[0];
const page2 = await stagehand.context.newPage();

const Schema = z.object({ title: z.string() });

const data1 = await stagehand.extract("get title", Schema, { page: page1 });
const data2 = await stagehand.extract("get title", Schema, { page: page2 });

```

--------------------------------

### Create Computer Use Agent with Anthropic (Python)

Source: https://docs.stagehand.dev/v2/basics/agent

Demonstrates creating a computer use agent with the Anthropic provider in Python. It covers model selection, instructions, and API key configuration.

```python
agent = stagehand.agent(
    model="claude-sonnet-4-20250514",
    instructions="You are a helpful assistant that can use a web browser.",
    options={
        "api_key": os.getenv("ANTHROPIC_API_KEY"),
    },
)
await agent.execute("apply for a job at Browserbase")
```

--------------------------------

### Extract Structured Data using Pydantic Schema (Python)

Source: https://docs.stagehand.dev/v2/first-steps/ai-rules

Explains how to use `page.extract()` with Pydantic models for structured data extraction. This method is recommended for ensuring data integrity and defining expected output formats, including single objects and lists.

```python
from pydantic import BaseModel, Field
from typing import List

class ButtonData(BaseModel):
    text: str = Field(..., description="Button text content")

data = await page.extract(
    instruction="extract the sign in button text",
    schema=ButtonData
)
```

```python
from pydantic import BaseModel, Field
from typing import List

class ButtonsData(BaseModel):
    buttons: List[str] = Field(..., description="List of button texts")

data = await page.extract(
    instruction="extract the text inside all buttons",
    schema=ButtonsData
)
```

```python
from pydantic import BaseModel, Field
from typing import List

class Company(BaseModel):
    name: str = Field(..., description="Company name")
    description: str = Field(..., description="Brief company description")

class Companies(BaseModel):
    companies: List[Company] = Field(..., description="List of companies")

companies_data = await page.extract(
    "Extract names and descriptions of 5 companies",
    schema=Companies
)
```

--------------------------------

### Troubleshoot 'No elements found' with TypeScript

Source: https://docs.stagehand.dev/basics/observe

This example shows how to troubleshoot the 'No elements found' error when using `observe()`. It includes waiting for the DOM to be loaded and trying alternative, more specific instructions if the initial observation yields no results.

```typescript
// Check page state before observing
const page = stagehand.context.pages()[0];
await page.waitForLoadState('domcontentloaded');

const actions = await stagehand.observe("find the submit button");

if (actions.length === 0) {
  console.log("No elements found, trying alternative instruction");
  const altActions = await stagehand.observe("find the button at the bottom of the form");
}
```

--------------------------------

### Scope Extractions with observe() and extract()

Source: https://docs.stagehand.dev/basics/observe

This snippet demonstrates how to use observe() to identify a specific element (e.g., a pricing table) and then use its selector with the extract() function for precise data extraction. This approach can significantly reduce token usage.

```javascript
const [table] = await stagehand.observe("find the pricing table");

const pricing = await stagehand.extract({
  instruction: "extract all pricing tiers",
  schema: PricingSchema,
  selector: table.selector
});
```

--------------------------------

### Install Stagehand Dependencies (TypeScript)

Source: https://docs.stagehand.dev/v2/first-steps/installation

Installs the Stagehand library and necessary dependencies (Playwright, Zod) for TypeScript projects using various package managers. Playwright is required for browser automation.

```bash
npm install @browserbasehq/stagehand playwright zod
```

```bash
pnpm add @browserbasehq/stagehand playwright zod
```

```bash
yarn add @browserbasehq/stagehand playwright zod
```

--------------------------------

### Execute Agent Task - TypeScript & Python

Source: https://docs.stagehand.dev/v2/references/agent

Illustrates how to execute tasks using the agent instance's 'execute' method. This can be done by providing a simple string instruction or a more detailed AgentExecuteOptions object (TypeScript) or a dictionary (Python) for finer control over execution parameters like max steps and auto-screenshots.

```typescript
// String instruction
await agent.execute(instruction: string): Promise<AgentResult>

// With options
await agent.execute(options: AgentExecuteOptions): Promise<AgentResult>
```

```python
# String instruction
await agent.execute(instruction: str) -> AgentResult

# With options dictionary
await agent.execute({
    "instruction": str,
    "max_steps": int = 20,
    "auto_screenshot": bool = True,
    "wait_between_actions": int = 0,
    "context": str = None
}) -> AgentResult
```

--------------------------------

### Perform an Action using Natural Language (Python)

Source: https://docs.stagehand.dev/v3/first-steps/ai-rules

Executes an action on a web page using natural language instructions. This method is part of the Page object in Stagehand Python and allows for flexible interaction with web elements. Best practices include keeping actions atomic and specific. Dependencies: stagehand-python library, initialized Stagehand context.

```python
# Assuming 'page' is an instance of Stagehand's Page
await page.act("Click the sign in button")
# For dynamic form filling
await page.act(f"Type '{user_email}' into the email input")
```

--------------------------------

### Extract Text from Buttons (TypeScript)

Source: https://docs.stagehand.dev/v2/first-steps/ai-rules

Extracts the text content from all buttons on a webpage using a specified schema. Requires Zod for schema definition and Stagehand's `page.extract` method.

```typescript
const data = await page.extract({
    instruction: "extract the text inside all buttons",
    schema: z.object({
      buttons: z.array(z.string()),
    })
  });
```

--------------------------------

### Ensure Reliable Actions with observe() and act()

Source: https://docs.stagehand.dev/v3/basics/act

Shows how to use `observe()` to find candidate actions on a page and then pass an observed action directly to `act()` for execution. This improves the reliability of automation by planning actions based on discovered elements.

```typescript
const [action] = await stagehand.observe("click the login button");

if (action) {
  await stagehand.act(action);
}
```

--------------------------------

### Extract Single Item Price with Schema (TypeScript)

Source: https://docs.stagehand.dev/v2/basics/extract

Shows how to extract a single item's price using a defined zod schema in TypeScript. This method ensures the output is structured and adheres to the specified schema.

```typescript
import { z } from 'zod/v3';

const item = await page.extract({
    instruction: "extract the price of the item",
    schema: z.object({
      price: z.number(),
    }),
  });
```

--------------------------------

### Conditional Interaction with Locators in TypeScript

Source: https://docs.stagehand.dev/v3/references/locator

Shows how to perform conditional interactions based on element visibility. It checks if an error message element is visible and logs its text content if it is.

```typescript
const errorMessage = page.locator(".error-message");
if (await errorMessage.isVisible()) {
  const text = await errorMessage.textContent();
  console.log("Error:", text);
}
```

--------------------------------

### Extract Navigation Links with URL Validation using Stagehand

Source: https://docs.stagehand.dev/v3/references/extract

This code snippet illustrates how to extract navigation links from a web page, ensuring that the extracted URLs are valid using Zod's `.url()` validator. The `stagehand.extract` function is used with a schema that defines an array of objects, each containing link text and a validated URL.

```typescript
import { z } from 'zod';

// Schema definition
const NavigationSchema = z.object({
  links: z.array(z.object({
    text: z.string(),
    url: z.string().url()  // URL validation
  }))
});

// Extraction with v3 API
const links = await stagehand.extract(
  "extract navigation links",
  NavigationSchema
);
```

--------------------------------

### Element Selection and Iteration in Iframes

Source: https://docs.stagehand.dev/v3/references/deeplocator

Shows how to count, select specific elements (first, nth), and iterate through elements found within iframes using `deepLocator` and methods like `count`, `first`, `nth`, and `innerText`.

```typescript
// Count elements across iframes
const buttons = page.deepLocator("iframe#widget >> button");
const count = await buttons.count();
console.log(`Found ${count} buttons in iframe`);

// Select specific element
const firstButton = buttons.first();
await firstButton.click();

const thirdButton = buttons.nth(2);
await thirdButton.click();

// Get text from all elements
for (let i = 0; i < count; i++) {
  const btn = buttons.nth(i);
  const text = await btn.innerText();
  console.log(`Button ${i}:`, text);
}
```

--------------------------------

### Improve Stagehand Element Targeting Specificity (TypeScript)

Source: https://docs.stagehand.dev/v3/basics/act

This snippet illustrates how to target elements more precisely with Stagehand's `act()` function to avoid selecting the wrong element. It contrasts a general instruction with more specific ones and shows how to use `observe()` for previewing element selection.

```typescript
// More precise element targeting
// Instead of:
// await stagehand.act("click the button");

// Use specific context:
// await stagehand.act("click the red 'Delete' button next to the user John Smith");

// Or preview with observe first:
const [action] = await stagehand.observe("click the submit button in the checkout form");
if (action.description.includes("checkout")) {
  await stagehand.act(action);
}
```

--------------------------------

### Waiting for Page Load States in Stagehand

Source: https://docs.stagehand.dev/v3/references/page

Provides examples of how to control when Stagehand considers a page loaded. This includes waiting for the 'load' event, 'networkidle', and specific lifecycle events like 'domcontentloaded', with configurable timeouts.

```typescript
// Navigate and wait for full load
await page.goto("https://example.com", {
  waitUntil: "load",
  timeoutMs: 30000
});

// Wait for network idle after navigation
await page.goto("https://spa-app.com", {
  waitUntil: "networkidle"
});

// Wait for specific load state
await page.waitForLoadState("domcontentloaded");
```

--------------------------------

### Locator SetInputFiles Method Signature in TypeScript

Source: https://docs.stagehand.dev/v3/references/locator

Shows the signature for `setInputFiles()`, used to set files on an `<input type="file">` element. It accepts file paths or `FileInput` payloads and can be used to clear selections by passing an empty array.

```typescript
await locator.setInputFiles(files: FileInput): Promise<void>
```

--------------------------------

### Extract Data with Custom LLM Models

Source: https://docs.stagehand.dev/v3/references/extract

This snippet shows how to extract data using custom LLM models with Stagehand. It includes examples of specifying models by string name or by providing a custom configuration object with API keys. This allows for flexibility in choosing different LLM providers and models.

```typescript
import {
  z
} from 'zod';

const DataSchema = z.object({
  title: z.string(),
  content: z.string()
});

// Using string format
const data1 = await stagehand.extract(
  "extract article data",
  DataSchema,
  { model: "openai/gpt-5-mini" }
);

// Using object format with custom configuration
const data2 = await stagehand.extract(
  "extract article data",
  DataSchema,
  {
    model: {
      modelName: "claude-3-5-sonnet-20241022",
      apiKey: process.env.ANTHROPIC_API_KEY
    }
  }
);

```

--------------------------------

### Configure Stagehand Docs MCP Server for Stagehand

Source: https://docs.stagehand.dev/v2/first-steps/ai-rules

This JSON configuration sets up the Stagehand Docs MCP server, providing direct access to official Stagehand documentation. It utilizes a specific URL to retrieve up-to-date API references and usage examples.

```json
{
  "mcpServers": {
    "stagehand-docs": {
      "url": "https://docs.stagehand.dev/mcp"
    }
  }
}
```

--------------------------------

### Advanced Local Stagehand Configuration

Source: https://docs.stagehand.dev/configuration/browser

Configures Stagehand with detailed local browser launch options for development. This includes settings for headless mode, developer tools, viewport size, custom executable paths, arguments, user data directories, proxy settings, and download behavior. It utilizes the 'LOCAL' environment and customizes `localBrowserLaunchOptions`.

```javascript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "LOCAL",
  localBrowserLaunchOptions: {
    headless: false, // Show browser window
    devtools: true, // Open developer tools
    viewport: { width: 1280, height: 720 },
    executablePath: '/opt/google/chrome/chrome', // Custom Chrome path
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-web-security',
      '--allow-running-insecure-content',
    ],
    userDataDir: './chrome-user-data', // Persist browser data
    preserveUserDataDir: true, // Keep data after closing
    chromiumSandbox: false, // Disable sandbox (adds --no-sandbox)
    ignoreHTTPSErrors: true, // Ignore certificate errors
    locale: 'en-US', // Set browser language
    deviceScaleFactor: 1.0, // Display scaling
    proxy: {
      server: 'http://proxy.example.com:8080',
      username: 'user',
      password: 'pass'
    },
    downloadsPath: './downloads', // Download directory
    acceptDownloads: true, // Allow downloads
    connectTimeoutMs: 30000, // Connection timeout
  },
});

await stagehand.init();
```

--------------------------------

### Basic Browserbase Configuration JSON

Source: https://docs.stagehand.dev/integrations/mcp/configuration

Provides a basic configuration for connecting to a Browserbase remote hosted server using its URL. This sets up the necessary mcpServers configuration for the 'browserbase' provider.

```json
{
  "mcpServers": {
    "browserbase": {
      "url": "your-smithery-url.com"
    }
  }
}
```

--------------------------------

### Create Computer Use Agent with Anthropic (TypeScript)

Source: https://docs.stagehand.dev/v2/basics/agent

Shows how to create a computer use agent using the Anthropic provider in TypeScript. It includes specifying the model, custom instructions, and API key.

```typescript
const agent = stagehand.agent({
  provider: "anthropic",
  model: "claude-sonnet-4-20250514",
  instructions: "You are a helpful assistant that can use a web browser.",
  options: {
    apiKey: process.env.ANTHROPIC_API_KEY,
  },
});
await agent.execute("apply for a job at Browserbase")
```

--------------------------------

### CrewAI Task for Data Extraction

Source: https://docs.stagehand.dev/v3/integrations/crew-ai/configuration

A CrewAI task designed for extracting structured data from a webpage. It instructs the agent to navigate to a products page, gather product names, prices, and descriptions, and format the output.

```python
extraction_task = Task(
    description="""
    Extract product information:
    1. Go to the products page
    2. Extract all product names, prices, and descriptions
    3. Format as structured data
    """,
    agent=researcher,
)
```

--------------------------------

### CrewAI Task for Form Submission

Source: https://docs.stagehand.dev/v3/integrations/crew-ai/configuration

A CrewAI task definition for submitting a web form. It specifies the URL, form field values ('John Doe', 'john@example.com'), and the expected action (submit and confirm success).

```python
form_task = Task(
    description="""
    Submit a contact form:
    1. Go to https://example.com/contact
    2. Fill out the form with name 'John Doe', email 'john@example.com'
    3. Submit and confirm success
    """,
    agent=researcher,
)
```

--------------------------------

### Highlight Element Visually

Source: https://docs.stagehand.dev/v3/references/locator

Applies a visual overlay to an element for debugging or verification purposes. It allows customization of duration and colors. This is an asynchronous operation.

```typescript
await locator.highlight(options?: HighlightOptions): Promise<void>
```

--------------------------------

### Getting a Specific Header Value (Comma-Joined)

Source: https://docs.stagehand.dev/v3/references/response

Asynchronously retrieves the value of a specific header, with multiple values joined by a comma. Returns null if the header is absent. Case-insensitive lookup.

```typescript
await response.headerValue(name: string): Promise<string | null>
```

--------------------------------

### Stagehand Initialization: Caching Changes (TypeScript)

Source: https://docs.stagehand.dev/v3/migrations/v2

Illustrates the change in caching configuration from a boolean `enableCaching` in v2 to a `cacheDir` string in v3, allowing for explicit specification of the cache directory.

```typescript
const stagehand = new Stagehand({
  env: "LOCAL",
  enableCaching: true
});
```

```typescript
const stagehand = new Stagehand({
  env: "LOCAL",
  cacheDir: "./stagehand-cache"  // Specify cache directory
});
```

--------------------------------

### Initialize Stagehand Constructor in Python

Source: https://docs.stagehand.dev/v2/references/stagehand

Shows how to initialize the Stagehand client in Python. Similar to TypeScript, it involves specifying the environment and various optional parameters for configuration. The `init()` method is also required here to prepare the Stagehand instance.

```python
from stagehand import Stagehand

stagehand = Stagehand(
    env: Literal["BROWSERBASE", "LOCAL"] = "BROWSERBASE",
    api_key: str = None,
    project_id: str = None,
    api_url: str = None,
    model_name: str = None,
    model_api_key: str = None,
    model_client_options: Dict[str, Any] = None,
    verbose: int = 1,
    logger: Callable = None,
    use_rich_logging: bool = True,
    dom_settle_timeout_ms: int = 3000,
    browserbase_session_create_params: Dict = None,
    browserbase_session_id: str = None,
    enable_caching: bool = False,
    self_heal: bool = True,
    wait_for_captcha_solves: bool = False,
    system_prompt: str = None,
    local_browser_launch_options: Dict[str, Any] = None,
    use_api: bool = True,
    experimental: bool = False,
)
await stagehand.init()
```

--------------------------------

### Configure OpenAI GPT-4o Model (JSON)

Source: https://docs.stagehand.dev/v3/integrations/mcp/configuration

Integrate OpenAI's GPT-4o model for enhanced browser automation. This configuration specifies the model name and requires a custom API key for authentication, along with project and Browserbase API keys.

```json
{
  "mcpServers": {
    "browserbase": {
      "command": "npx",
      "args": [
        "@browserbasehq/mcp-server-browserbase",
        "--modelName", "gpt-4o",
        "--modelApiKey", "your_openai_api_key"
      ],
      "env": {
        "BROWSERBASE_API_KEY": "your_api_key",
        "BROWSERBASE_PROJECT_ID": "your_project_id"
      }
    }
  }
}
```

--------------------------------

### Stagehand Multi-Page Observation

Source: https://docs.stagehand.dev/v3/references/observe

Demonstrates how to perform element observations across multiple pages within a browsing context. This includes observing on existing pages and newly created pages using the Stagehand context.

```typescript
// Observe on specific pages
const page1 = stagehand.context.pages()[0];
const page2 = await stagehand.context.newPage();

const page1Actions = await stagehand.observe("find navigation", { page: page1 });
const page2Actions = await stagehand.observe("find buttons", { page: page2 });
```

--------------------------------

### Define Product and E-commerce Schemas with Pydantic (Python)

Source: https://docs.stagehand.dev/v2/references/extract

Shows how to define data schemas for product and e-commerce information using Pydantic in Python. This covers creating classes that inherit from `BaseModel` to define fields with types, descriptions, validation constraints, and nested data structures.

```python
from pydantic import BaseModel, Field
from typing import Optional, List

# Schema with descriptions and validation
class Product(BaseModel):
    price: float = Field(description="Product price in USD")
    rating: float = Field(ge=0, le=5, description="Customer rating out of 5")
    available: bool = Field(description="Whether product is in stock")
    tags: Optional[List[str]] = None

# Nested schema
class Price(BaseModel):
    current: float
    original: Optional[float] = None

class Review(BaseModel):
    rating: int
    comment: str

class ProductDetails(BaseModel):
    name: str
    price: Price

class EcommerceData(BaseModel):
    product: ProductDetails
    reviews: List[Review]
```

--------------------------------

### Preview and Act on Actions using `observe` - Python

Source: https://docs.stagehand.dev/v2/best-practices/caching

Leverages the `observe` function to obtain a preview of a desired action. This preview, represented as a dictionary mirroring a Playwright action, can be directly passed to `page.act` for execution without subsequent LLM inference, thereby optimizing performance.

```python
actions = await page.observe("Click the quickstart link")
action_preview = actions[0]

# action_preview is a dictionary version of a Playwright action:
# {
#	"description": "The quickstart link",
#	"method": "click",
#	"selector": "/html/body/div[1]/div[1]/a",
#	"arguments": [],
# }

# NO LLM INFERENCE when calling act on the preview
await page.act(action_preview)
```

--------------------------------

### Enable LLM Inference Logging to File

Source: https://docs.stagehand.dev/v3/configuration/logging

This example demonstrates initializing Stagehand for local development with a higher verbosity level and enabling the 'logInferenceToFile' option. This setting causes all LLM requests and responses to be saved to disk for debugging purposes.

```typescript
const stagehand = new Stagehand({
  env: "LOCAL",
  verbose: 2,
  logInferenceToFile: true  // Writes files to ./inference_summary/
});
```

--------------------------------

### Stagehand State Checks

Source: https://docs.stagehand.dev/v3/references/locator

Provides examples of checking the state of elements, including visibility, checkbox status, input values, and text content using Stagehand.

```typescript
// Check visibility
const modal = page.locator(".modal");
if (await modal.isVisible()) {
  console.log("Modal is visible");
}

// Check checkbox state
const checkbox = page.locator("input#subscribe");
const checked = await checkbox.isChecked();
console.log("Subscribed:", checked);

// Get input value
const email = page.locator("input#email");
const value = await email.inputValue();
console.log("Email:", value);

// Get text content
const heading = page.locator("h1");
const text = await heading.textContent();
console.log("Heading:", text);
```

--------------------------------

### Preview and Act on Actions using `observe` - TypeScript

Source: https://docs.stagehand.dev/v2/best-practices/caching

Uses the `observe` function to get a preview of a user-intended action. The preview, a JSON-ified Playwright action object, can then be passed to `page.act` to execute it without any additional LLM calls, improving efficiency.

```typescript
const [actionPreview] = await page.observe("Click the quickstart link");

/** actionPreview is a JSON-ified version of a Playwright action:
{
	description: "The quickstart link",
	method: "click",
	selector: "/html/body/div[1]/div[1]/a",
	arguments: [],
}
**/ 

// NO LLM INFERENCE when calling act on the preview
await page.act(actionPreview)
```

--------------------------------

### Manage Multiple Browser Pages

Source: https://docs.stagehand.dev/v3/references/stagehand

Shows how to handle multiple browser pages within a single Stagehand instance. This includes opening new pages, navigating them, and switching the active page for subsequent actions. This is essential for complex workflows involving multiple tabs or windows.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({ env: "LOCAL" });
await stagehand.init();

// Get the first page
const page1 = stagehand.context.pages()[0];
await page1.goto("https://example.com");

// Create second page
const page2 = await stagehand.context.newPage();
await page2.goto("https://another-site.com");

// Switch active page
stagehand.context.setActivePage(page2);

// Now context.activePage() returns page2
await stagehand.act("click the button");

await stagehand.close();
```

--------------------------------

### Cost Monitoring with Stagehand Metrics

Source: https://docs.stagehand.dev/v2/best-practices/cost-optimization

Tracks token usage for cost estimation. It accesses metrics from the Stagehand object to calculate total tokens used and estimate the associated cost based on a per-token rate. This helps in identifying potential spending optimizations.

```typescript
// Monitor token usage
const metrics = stagehand.metrics;
console.log(`Total tokens: ${metrics.totalPromptTokens + metrics.totalCompletionTokens}`);
console.log(`Estimated cost: $${(metrics.totalPromptTokens + metrics.totalCompletionTokens) * 0.00001}`);
```

```python
# Monitor token usage
metrics = stagehand.metrics
total_tokens = metrics['total_prompt_tokens'] + metrics['total_completion_tokens']
print(f"Total tokens: {total_tokens}")
print(f"Estimated cost: ${total_tokens * 0.00001:.4f}")
```

--------------------------------

### act() Method Signatures in TypeScript

Source: https://docs.stagehand.dev/v2/references/act

Demonstrates the different ways to call the `act()` method in TypeScript. It supports calling with a string instruction, an `ActOptions` object for more detailed control, or an `ObserveResult` to re-execute a previous action. The `ActOptions` interface defines available configuration parameters.

```typescript
await page.act(instruction: string): Promise<ActResult>

await page.act(options: ActOptions): Promise<ActResult>

await page.act(observeResult: ObserveResult): Promise<ActResult>
```

```typescript
interface ActOptions {
  action: string;
  modelName?: AvailableModel;
  modelClientOptions?: ClientOptions;
  variables?: Record<string, string>;
  domSettleTimeoutMs?: number;
  timeoutMs?: number;
  iframes?: boolean;
}
```

--------------------------------

### Basic Stagehand Tool Usage (TypeScript)

Source: https://docs.stagehand.dev/v3/integrations/langchain/configuration

Demonstrates how to use individual Stagehand tools (navigate, act, observe, extract) obtained from the StagehandToolkit. Includes examples of invoking each tool with appropriate arguments and handling results.

```typescript
import { z } from "zod";

// Navigate to a website
const navigateTool = stagehandToolkit.tools.find(
    (t) => t.name === "stagehand_navigate"
);
await navigateTool.invoke("https://www.google.com");

// Perform an action
const actionTool = stagehandToolkit.tools.find(
    (t) => t.name === "stagehand_act"
);
await actionTool.invoke('Search for "OpenAI"');

// Observe the page
const observeTool = stagehandToolkit.tools.find(
    (t) => t.name === "stagehand_observe"
);
const result = await observeTool.invoke(
    "What actions can be performed on the current page?"
);
console.log(JSON.parse(result));

// Extract structured data
const extractTool = stagehandToolkit.tools.find(
    (t) => t.name === "stagehand_extract"
);
const extractResult = await extractTool.invoke({
    instruction: "Extract the main heading and description",
    schema: z.object({
        heading: z.string(),
        description: z.string(),
    }),
});
console.log(extractResult);
```

--------------------------------

### Track Stagehand LLM Metrics and Automation Performance

Source: https://docs.stagehand.dev/configuration/observability

This TypeScript code demonstrates how to initialize Stagehand, retrieve real-time metrics, and log performance data during automation. It requires the `@browserbasehq/stagehand` library and an environment configured for BROWSERBASE. Metrics are fetched asynchronously.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({ env: "BROWSERBASE" });
await stagehand.init();

// Metrics are async in V3
const metrics = await stagehand.metrics;
console.log(metrics);

// Monitor during automation
const startTime = Date.now();
const initialMetrics = await stagehand.metrics;

// ... perform automation tasks
const page = stagehand.context.pages()[0];
await page.goto("https://example.com");
await stagehand.act("click the login button");
const data = await stagehand.extract({
  instruction: "extract user info",
  schema: UserSchema
});

const finalMetrics = await stagehand.metrics;
const executionTime = Date.now() - startTime;

console.log('Automation Summary:', {
  totalTokens: finalMetrics.totalPromptTokens + finalMetrics.totalCompletionTokens,
  executionTime: `${executionTime}ms`,
  avgInferenceTime: `${finalMetrics.totalInferenceTimeMs / 3}ms`,
});

```

--------------------------------

### extract() Method

Source: https://docs.stagehand.dev/v2/references/extract

The extract() method allows for the extraction of structured data from web pages. It supports extraction with a schema, with only a natural language instruction, or to retrieve the raw page content.

```APIDOC
## POST /websites/stagehand_dev/extract

### Description
Extracts structured data from a web page based on provided instructions or a schema. This method can also retrieve the raw page content if no parameters are specified.

### Method
POST

### Endpoint
/websites/stagehand_dev/extract

### Parameters
#### Query Parameters
- **instruction** (string) - Optional - Natural language description of what data to extract.
- **schema** (z.ZodSchema | BaseModel) - Optional - Type schema defining the structure of data to extract. Ensures type safety and validation.
- **selector** (string) - Optional - XPath selector to limit extraction scope. Reduces token usage and improves accuracy.
- **iframes** (boolean) - Optional - Set to `true` if content exists within iframes. Defaults to `false`.
- **modelName** (AvailableModel) - Optional - Override the default LLM model for this extraction.
- **modelClientOptions** (ClientOptions) - Optional - Model-specific configuration options.
- **domSettleTimeoutMs** (number) - Optional - Maximum time to wait for DOM to stabilize. Defaults to `30000`.

### Request Body
This endpoint does not explicitly define a request body in the provided documentation. Parameters are expected as query parameters or method arguments in code examples.

### Request Example
```json
{
  "instruction": "Extract the main title and all paragraph texts.",
  "schema": {
    "type": "object",
    "properties": {
      "title": {"type": "string"},
      "paragraphs": {"type": "array", "items": {"type": "string"}}
    }
  },
  "selector": "//div[@id='content']",
  "iframes": false,
  "domSettleTimeoutMs": 15000
}
```

### Response
#### Success Response (200)
- **extraction** (string) - Description depends on the parameters used. Can be a string of extracted data, or a structured object matching the provided schema.
- **pageText** (string) - Raw page content if no parameters were provided.

#### Response Example (With Schema)
```json
{
  "title": "Example Page Title",
  "paragraphs": [
    "This is the first paragraph.",
    "This is the second paragraph."
  ]
}
```

#### Response Example (String Only)
```json
{
  "extraction": "Extracted string data."
}
```

#### Response Example (No Parameters)
```json
{
  "pageText": "<html><body><h1>Page Content</h1>...</body></html>"
}
```
```

--------------------------------

### Include Success Criteria in Agent Tasks (TypeScript)

Source: https://docs.stagehand.dev/v3/best-practices/prompting-best-practices

Shows how to define clear success criteria within agent task instructions. This helps the agent understand when a task is complete and allows for automated validation of results. The 'instruction' parameter should clearly state the expected outcome.

```typescript
await agent.execute({
  instruction: "Add 3 smartphone cases to cart and confirm the cart shows exactly 3 items with total price",
  maxSteps: 20
});
```

--------------------------------

### Retry Actions with Exponential Backoff for intermittent issues

Source: https://docs.stagehand.dev/v2/basics/act

Implement exponential backoff to handle intermittent 'method not supported' errors by retrying the action with increasing delays. This pattern is useful for transient network issues or race conditions where retrying the operation after a short delay can resolve the problem.

```TypeScript
// Retry with exponential backoff for intermittent issues
const prompt = "click the submit button";
const maxRetries = 3;

for (let attempt = 0; attempt <= maxRetries; attempt++) {
  try {
    await page.act(prompt, { timeoutMs: 10000 + (attempt * 5000) });
    break; // Success, exit retry loop
  } catch (error) {
    if (error.message.includes("method not supported") && attempt < maxRetries) {
      // Exponential backoff: wait 2^attempt seconds
      const delay = Math.pow(2, attempt) * 1000;
      console.log(`Retry ${attempt + 1}/${maxRetries} after ${delay}ms`);
      await new Promise(resolve => setTimeout(resolve, delay));
    } else {
      throw error;
    }
  }
}
```

```Python
# Retry with exponential backoff for intermittent issues
import asyncio

prompt = "click the submit button"
max_retries = 3

for attempt in range(max_retries + 1):
    try:
        timeout = 10000 + (attempt * 5000)
        await page.act(prompt, {"timeoutMs": timeout})
        break  # Success, exit retry loop
    except Exception as error:
        if "method not supported" in str(error) and attempt < max_retries:
            # Exponential backoff: wait 2^attempt seconds
            delay = 2 ** attempt
            print(f"Retry {attempt + 1}/{max_retries} after {delay}s")
            await asyncio.sleep(delay)
        else:
            raise error
```

--------------------------------

### Basic Stagehand and Puppeteer Setup

Source: https://docs.stagehand.dev/v3/integrations/puppeteer

Initialize Stagehand and connect Puppeteer to Stagehand's browser instance. This involves creating a Stagehand instance, initializing it, and then using puppeteer.connect() with the Stagehand's connectURL.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";
import puppeteer from "puppeteer-core";

const stagehand = new Stagehand({
  env: "LOCAL", // or "BROWSERBASE"
  model: "openai/gpt-5",
});

await stagehand.init();

// Connect Puppeteer to Stagehand's browser
const browser = await puppeteer.connect({
  browserWSEndpoint: stagehand.connectURL(),
  defaultViewport: null,
});

const pages = await browser.pages();
const ppPage = pages[0];
```

--------------------------------

### act() Method Signatures in Python

Source: https://docs.stagehand.dev/v2/references/act

Illustrates the Python implementation of the `act()` method. Similar to TypeScript, it allows for actions via string instructions, comprehensive parameterization using keyword arguments, and re-execution of observed actions. Type hints are used for clarity.

```python
await page.act(instruction: str) -> ActResult

await page.act(
    instruction: str,
    variables: Dict[str, str] = None,
    dom_settle_timeout_ms: int = None,
    timeout_ms: int = None,
    model_name: AvailableModel = None,
    model_client_options: Dict = None,
    iframes: bool = None,
) -> ActResult

await page.act(observe_result: ObserveResult) -> ActResult
```

--------------------------------

### Initialize Stagehand with Local Environment Configuration

Source: https://docs.stagehand.dev/configuration/logging

Initializes the Stagehand instance with the environment set to 'LOCAL' and verbose logging enabled for full debug output. This is typically used during development.

```javascript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "LOCAL",
  verbose: 2,  // Full debug output
  // restOfYourConfiguration...
});

```

--------------------------------

### Validate with Observe Before Extracting (Python)

Source: https://docs.stagehand.dev/v2/basics/extract

Combines `page.observe()` to understand page structure with targeted extraction instructions to ensure consistent and accurate results. Helps in debugging inconsistent extraction outputs.

```python
# First observe to understand the page structure
elements = await page.observe("find all product listings")
print("Found elements:", [e.description for e in elements])

# Then extract with specific targeting
products = await page.extract(
    "extract name and price from each product listing shown on the page",
    schema=ProductSchema
)
```

--------------------------------

### Locator Fill Method Signature and Usage in TypeScript

Source: https://docs.stagehand.dev/v3/references/locator

Presents the signature for the `fill()` method, used to populate input, textarea, or contenteditable elements. It takes a required string value. The method handles various input types efficiently, including clearing existing content.

```typescript
await locator.fill(value: string): Promise<void>
```

--------------------------------

### Install Stagehand Dependencies (yarn)

Source: https://docs.stagehand.dev/v2/integrations/vercel/configuration

Installs the necessary Stagehand, Browserbase SDK, Playwright, and Zod packages using yarn. This is a prerequisite for utilizing Stagehand's features in your Next.js application.

```bash
yarn add @browserbasehq/stagehand @browserbasehq/sdk playwright zod
```

--------------------------------

### Configure Browserbase Environment Variables

Source: https://docs.stagehand.dev/integrations/langchain/configuration

Sets up essential environment variables for remote browser automation using Browserbase. These are your API key and project ID.

```bash
BROWSERBASE_API_KEY="your-browserbase-api-key"
BROWSERBASE_PROJECT_ID="your-browserbase-project-id"

```

--------------------------------

### Act with Cache Functionality (TypeScript, Python)

Source: https://docs.stagehand.dev/v2/best-practices/caching

This function checks the cache for a given key. If found, it retrieves the cached action; otherwise, it observes the action and caches it. It then executes the action. If an error occurs and `selfHeal` is enabled, it retries the action directly. Dependencies include `Page` object and caching functions (`getCache`, `setCache`).

```typescript
async function actWithCache(page: Page, key: string, prompt: string, selfHeal = false) {
		try {
			const cacheExists = await getCache(key);

			let action: ObserveResult;
			if (cacheExists) {
			// Get the cached action
			action = await getCache(prompt);
			} else {
			// Get the observe result (the action)
			[action] = await page.observe(prompt);

			// Cache the action
			await setCache(prompt, action);
			}

			// Run the action (no LLM inference)
			await page.act(action);
		} catch (e) {
			console.error(e);
			// in selfHeal mode, we'll retry the action
			if (selfHeal) {
				console.log("Attempting to self-heal...");
				await page.act(prompt);
			}
			else {
				throw e;
			}
		}
	}
```

```python
async def act_with_cache(page, key: str, prompt: str, self_heal: bool = False):
    try:
        cache_exists = await get_cache(key)

        if cache_exists:
            # Get the cached action
            action = await get_cache(prompt)
        else:
            # Get the observe result (the action)
            actions = await page.observe(prompt)
            action = actions[0]

            # Cache the action
            await set_cache(prompt, action)

        # Run the action (no LLM inference)
        await page.act(action)
    except Exception as e:
        print(f"Error: {e}")
        # in self_heal mode, we'll retry the action
        if self_heal:
            print("Attempting to self-heal...")
            await page.act(prompt)
        else:
            raise e
```

--------------------------------

### Stagehand Multi-Page Actions

Source: https://docs.stagehand.dev/v3/references/act

Shows how to manage and interact with multiple browser pages using Stagehand. It covers creating new pages and directing actions to specific pages, enabling complex multi-page workflows.

```typescript
// Create multiple pages
const page1 = stagehand.context.pages()[0];
const page2 = await stagehand.context.newPage();

// Perform actions on specific pages
await stagehand.act("click the first link", { page: page1 });
await stagehand.act("click the second link", { page: page2 });
```

--------------------------------

### Observe Page Elements (Python)

Source: https://docs.stagehand.dev/v2/basics/observe

This function discovers key elements on a page and returns structured actions (selector, method, args) that can be instantly run with 'act' or used to target 'extract'. It's useful for planning workflows, discovering available actions, and validating element existence before performing critical actions.

```python
# Plan & validate
buttons = await page.observe("Find the log in / sign up buttons")
```

```python
await page.act(buttons[0]) # No LLM!
```

```python
fields = await page.observe("Find all the fields in the form")
for field in fields:
  await page.act(field) # No LLM!
```

```python
# Use observe to validate elements before extraction
[ table ] = await page.observe("Find the data table")

extraction = await page.extract(
  "Extract data from the table",
  schema=Data, # Pydantic schema
  selector=table.selector # Reduce context scope needed for extraction
)
```

--------------------------------

### Stagehand Active Page Tracking and Actions (TypeScript)

Source: https://docs.stagehand.dev/v3/references/context

This snippet focuses on managing the active page within Stagehand. It shows how to create multiple pages, observe which page is active by default (the last created), explicitly set the active page using `setActivePage`, and then perform actions on the currently active page.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({ env: "LOCAL" });
await stagehand.init();
const context = stagehand.context;

// Create pages
const homePage = await context.newPage("https://example.com");
const aboutPage = await context.newPage("https://example.com/about");
const contactPage = await context.newPage("https://example.com/contact");

// The last created page (contactPage) is now active
console.log("Active:", context.activePage()?.url());
// Output: "https://example.com/contact"

// Switch to home page
context.setActivePage(homePage);
console.log("Active:", context.activePage()?.url());
// Output: "https://example.com"

// Now act on the active page (homePage)
await stagehand.act("click the header link");

await stagehand.close();
```

--------------------------------

### Stagehand Caching

Source: https://docs.stagehand.dev/v3/references/act

Explains how to leverage caching for Stagehand actions to improve performance and reliability.

```APIDOC
## Stagehand Caching

### Description
This section describes how to use Stagehand's caching capabilities, which are available out-of-the-box in v3. Caching allows you to observe an action first and then reuse the observed action details later, improving efficiency.

### Method
Not Applicable (Code Example)

### Endpoint
Not Applicable (Code Example)

### Parameters
Not Applicable (Code Example)

### Request Example
Not Applicable (Code Example)

### Response
Not Applicable (Code Example)

### Code Example
```typescript
// Observe first to plan the action
const [action] = await stagehand.observe("click the submit button");

// Cache and reuse the action
if (action) {
  await stagehand.act(action);
}

// Later, reuse the same cached action
await stagehand.act(action);
```
```

--------------------------------

### Schema-less Extraction in Stagehand

Source: https://docs.stagehand.dev/v3/migrations/v2

Shows how to perform schema-less extractions using the 'extract()' method in Stagehand v2 and v3. Both versions support extracting specific text based on an instruction or the entire page content.

```typescript
// String instruction
const result = await page.extract("get the page title");
// Returns: { extraction: "Page Title" }

// Raw page content
const content = await page.extract();
// Returns: { page_text: "..." }
```

```typescript
// String instruction
const result = await stagehand.extract("get the page title");
// Returns: { extraction: "Page Title" }

// Raw page content
const content = await stagehand.extract();
// Returns: { pageText: "..." }
```

--------------------------------

### Browserbase Stagehand Extract

Source: https://docs.stagehand.dev/v3/integrations/mcp/tools

Extracts all text content from the current web page, filtering out non-textual elements like CSS and JavaScript. Useful for content scraping.

```APIDOC
## browserbase_stagehand_extract

### Description
Extract all text content from the current page (filters out CSS and JavaScript).

### Method
POST

### Endpoint
/browserbase_stagehand_extract

### Parameters
#### Request Body
- **instruction** (string) - Optional - A specific instruction for extraction, though typically used without parameters for full page text.

### Request Example
```json
{
  "instruction": "Extract main article content"
}
```

### Response
#### Success Response (200)
- **extracted_text** (string) - The extracted text content from the current page.

#### Response Example
```json
{
  "extracted_text": "This is the main content of the page..."
}
```
```

--------------------------------

### Set a Specific Page as Active (TypeScript)

Source: https://docs.stagehand.dev/v3/references/context

Designates a specific page as the active one within the context. This action brings the page to the foreground (in headed mode) and makes it the default for subsequent operations.

```typescript
context.setActivePage(page: Page): void
```

--------------------------------

### Log LLM Inference JSON Example

Source: https://docs.stagehand.dev/v2/configuration/logging

This JSON log structure captures details of a completed LLM inference. It specifies the category, a message indicating completion, the log level, and auxiliary data such as the model used, token counts (prompt and completion), and execution time. This helps in monitoring and analyzing LLM performance.

```json
{
  "category": "llm",
  "message": "inference completed", 
  "level": 1,
  "auxiliary": {
    "model": "gpt-4o",
    "tokens": {"prompt": 3451, "completion": 45},
    "executionTime": {"value": "951", "unit": "ms"}
  }
}
```

--------------------------------

### Get Page Content (TypeScript, Python)

Source: https://docs.stagehand.dev/v2/best-practices/caching

Retrieves the complete HTML content of the current page. This method is useful for advanced caching strategies where the cache key needs to be generated based on the page's DOM structure or content. It returns a string representing the HTML.

```typescript
// Get the page content
const pageContent = await page.content();
```

```python
# Get the page content
page_content = await page.content()
```

--------------------------------

### Stagehand Form Handling

Source: https://docs.stagehand.dev/v3/references/locator

Illustrates how to fill multiple form fields, select options from dropdowns and multi-select elements, check/uncheck checkboxes, and submit forms using Stagehand.

```typescript
// Fill multiple form fields
const form = page.locator("form#login");

await page.locator("#username").fill("myuser");
await page.locator("#password").fill("mypass");

// Select from dropdown
await page.locator("select#country").selectOption("US");

// Multi-select
await page.locator("select#skills").selectOption(["js", "ts", "react"]);

// Check checkbox
const termsCheckbox = page.locator("input#terms");
const isChecked = await termsCheckbox.isChecked();
if (!isChecked) {
  await termsCheckbox.click();
}

// Submit
await page.locator("button[type=submit]").click();
```

--------------------------------

### Install CrewAI and Stagehand Dependencies (Python)

Source: https://docs.stagehand.dev/integrations/crew-ai/configuration

Installs the necessary Python packages for CrewAI and Stagehand integration. This includes the core CrewAI library, its tools, and the Stagehand tool itself.

```bash
pip install stagehand crewai crewai-tools
```

--------------------------------

### Locator Type Definition in TypeScript

Source: https://docs.stagehand.dev/v3/references/locator

Defines the `Locator` interface in TypeScript, outlining available methods for actions (like `click`, `fill`), state checking (like `isVisible`, `isChecked`), selection (like `nth`, `first`), and utilities (like `highlight`).

```typescript
interface Locator {
  // Actions
  click(options?: { button?: MouseButton; clickCount?: number }): Promise<void>;
  fill(value: string): Promise<void>;
  type(text: string, options?: { delay?: number }): Promise<void>;
  hover(): Promise<void>;
  selectOption(values: string | string[]): Promise<string[]>;
  setInputFiles(files: FileInput): Promise<void>;

  // State
  isVisible(): Promise<boolean>;
  isChecked(): Promise<boolean>;
  inputValue(): Promise<string>;
  textContent(): Promise<string>;
  innerText(): Promise<string>;
  innerHtml(): Promise<string>;

  // Selection
  count(): Promise<number>;
  nth(index: number): Locator;
  first(): Locator;

  // Utilities
  highlight(options?: HighlightOptions): Promise<void>;
  scrollTo(percent: number | string): Promise<void>;
  centroid(): Promise<{ x: number; y: number }>;
  backendNodeId(): Promise<BackendNodeId>;
  sendClickEvent(options?: EventOptions): Promise<void>;
}
```

--------------------------------

### Browserbase Stagehand Observe

Source: https://docs.stagehand.dev/v2/integrations/mcp/tools

Observes the web page to find actionable elements based on a specific instruction.

```APIDOC
## browserbase_stagehand_observe

### Description
Observe and find actionable elements on the web page.

### Method
POST

### Endpoint
/browserbase_stagehand_observe

### Parameters
#### Request Body
- **instruction** (string) - Required - Specific instruction for observation (e.g., "find the login button", "locate search form")

### Request Example
```json
{
  "instruction": "find the username input field"
}
```

### Response
#### Success Response (200)
(No specific response fields defined in the source, typically returns information about found elements)

#### Response Example
```json
{
  "elements": [
    {
      "selector": "#username",
      "text": "Username"
    }
  ]
}
```
```

--------------------------------

### Accessing Response URL

Source: https://docs.stagehand.dev/v3/references/response

Retrieves the final URL associated with the HTTP navigation request. This is a synchronous operation.

```typescript
response.url(): string
```

--------------------------------

### Configure Stagehand with Google AI Client

Source: https://docs.stagehand.dev/configuration/models

This snippet demonstrates creating a Google AI provider and an `AISdkClient` for use with Stagehand. The Google API key should be set in your environment variables.

```typescript
import { createGoogle } from '@ai-sdk/google';
import { AISdkClient } from '@browserbasehq/stagehand';

const googleProvider = createGoogle({
  apiKey: process.env.GEMINI_API_KEY,
});

const googleClient = new AISdkClient({
  model: googleProvider("google/gemini-2.5-flash"),
});

const stagehand = new Stagehand({
  env: "BROWSERBASE",
  llmClient: googleClient
});

await stagehand.init();

```

--------------------------------

### Run Custom Evaluations (Bash)

Source: https://docs.stagehand.dev/v3/basics/evals

Commands to execute custom evaluations created with Stagehand. This includes running a specific custom evaluation by its name, running all evaluations within a defined custom category, or running a specific evaluation with advanced settings like specifying the model, timeout, and retries.

```bash
# Test your custom evaluation
evals run custom_task_name

# Run the entire custom category
evals run custom

# Run with specific settings
evals run custom_task_name -e browserbase -t 5 -m gpt-4o
```

--------------------------------

### Extending AISdkClient for Custom Logic

Source: https://docs.stagehand.dev/configuration/models

Demonstrates how to extend the `LLMClient` class to implement custom logic, such as retry mechanisms, for AI SDK operations.

```APIDOC
## Extending AISdkClient for Custom Logic

### Description
Demonstrates how to extend the `LLMClient` class to implement custom logic, such as retry mechanisms, for AI SDK operations.

### Method
Class Extension

### Endpoint
N/A (Client-side code)

### Parameters
N/A

### Request Example
```javascript
import { LLMClient } from "@browserbasehq/stagehand";

class CustomRetryClient extends LLMClient {
  async createChatCompletion(options) {
    let retries = 3;
    while (retries > 0) {
      try {
        return await super.createChatCompletion(options);
      } catch (error) {
        retries--;
        if (retries === 0) throw error;
        await new Promise((r) => setTimeout(r, 1000 * (4 - retries)));
      }
    }
  }
}
```

### Response
#### Success Response (200)
N/A

#### Response Example
N/A
```

--------------------------------

### Configure Anthropic Claude Sonnet Model (JSON)

Source: https://docs.stagehand.dev/v3/integrations/mcp/configuration

Set up Anthropic's Claude 3.5 Sonnet model for advanced AI capabilities within browser automation. This JSON configuration includes the model name and requires a specific API key from Anthropic.

```json
{
  "mcpServers": {
    "browserbase": {
      "command": "npx",
      "args": [
        "@browserbasehq/mcp-server-browserbase",
        "--modelName", "claude-3-5-sonnet-latest",
        "--modelApiKey", "your_anthropic_api_key"
      ],
      "env": {
        "BROWSERBASE_API_KEY": "your_api_key",
        "BROWSERBASE_PROJECT_ID": "your_project_id"
      }
    }
  }
}
```

--------------------------------

### Extract Data with String Instruction (Python)

Source: https://docs.stagehand.dev/v2/references/extract

Extract data from a web page based on a natural language instruction, returning the result as a dictionary. This method is suitable for straightforward text extraction tasks.

```python
await page.extract(instruction: str) -> Dict[str, str]
```

--------------------------------

### Extract Data from a Specific Page (TypeScript)

Source: https://docs.stagehand.dev/v3/first-steps/ai-rules

Extracts data from a page that is not necessarily the currently active one, by providing a specific page object to the `extract` method.

```typescript
// Extract from a specific page (when you need to target a page that isn't currently active)
const data = await stagehand.extract(
  "extract the placeholder text on the name field",
  { page: page2 },
);
```

--------------------------------

### Use Persistent Browser Contexts (JSON)

Source: https://docs.stagehand.dev/v3/integrations/mcp/configuration

Configure persistent browser contexts to maintain authentication and session state across multiple browsing sessions. This JSON defines the MCP server command with a specific context ID and required environment variables.

```json
{
  "mcpServers": {
    "browserbase": {
      "command": "npx",
      "args": ["@browserbasehq/mcp-server-browserbase", "--contextId", "your_context_id"],
      "env": {
        "BROWSERBASE_API_KEY": "your_api_key",
        "BROWSERBASE_PROJECT_ID": "your_project_id"
      }
    }
  }
}
```

--------------------------------

### Get the Active Page (TypeScript)

Source: https://docs.stagehand.dev/v3/references/context

Retrieves the currently active page within the context. The active page is the most recently interacted with or created page. It can be undefined if no pages exist.

```typescript
context.activePage(): Page | undefined
```

--------------------------------

### Error Handling for MCP Connections in TypeScript

Source: https://docs.stagehand.dev/best-practices/mcp-integrations

This TypeScript code snippet illustrates robust error handling for MCP connections. It uses a `try...catch` block to gracefully manage potential errors during the connection or execution phases, allowing for fallback behavior and logging of issues.

```typescript
try {
  const client = await connectToMCPServer(serverUrl);
  
  const agent = stagehand.agent({
    integrations: [client],
    // ... other config
  });
  
  const result = await agent.execute(instruction);
} catch (error) {
  console.error("MCP integration failed:", error);
  // Handle fallback behavior
}

```

--------------------------------

### TypeScript: Handle MCP Connection Errors

Source: https://docs.stagehand.dev/v3/best-practices/mcp-integrations

Demonstrates how to implement try-catch blocks for robust error handling when connecting to and interacting with an MCP server. This ensures graceful failure and allows for fallback mechanisms if the connection or execution fails.

```typescript
try {
  const client = await connectToMCPServer(serverUrl);
  
  const agent = stagehand.agent({
    integrations: [client],
    // ... other config
  });
  
  const result = await agent.execute(instruction);
} catch (error) {
  console.error("MCP integration failed:", error);
  // Handle fallback behavior
}
```

--------------------------------

### Extract Raw Page Content (TypeScript)

Source: https://docs.stagehand.dev/v2/references/extract

Retrieve the entire raw content of the web page as text. This method takes no parameters and is useful for general content scraping or as a fallback.

```typescript
await page.extract(): Promise<{ pageText: string }>
```

--------------------------------

### List and Filter Browserbase Sessions

Source: https://docs.stagehand.dev/v3/configuration/observability

Retrieves a list of Browserbase sessions, allowing filtering by status and querying by metadata using the Browserbase SDK. Requires BROWSERBASE_API_KEY environment variable. Returns session details including ID, status, timestamps, region, resource usage, and user metadata.

```typescript
import { Browserbase } from "@browserbasehq/sdk";

const browserbase = new Browserbase({
  apiKey: process.env.BROWSERBASE_API_KEY,
});

// List sessions with filtering
async function getFilteredSessions() {
  const sessions = await browserbase.sessions.list({
    status: 'RUNNING'
  });
  
  return sessions.map(session => ({
    id: session.id,
    status: session.status, // RUNNING, COMPLETED, ERROR, TIMED_OUT
    startedAt: session.startedAt,
    endedAt: session.endedAt,
    region: session.region,
    avgCpuUsage: session.avgCpuUsage,
    memoryUsage: session.memoryUsage,
    proxyBytes: session.proxyBytes,
    userMetadata: session.userMetadata
  }));
}

// Query sessions by metadata
async function querySessionsByMetadata(query: string) {
  const sessions = await browserbase.sessions.list({
    q: query
  });
  
  return sessions;
}
```

--------------------------------

### ExtractOptions Interface Definition (TypeScript)

Source: https://docs.stagehand.dev/v2/references/extract

Defines the structure for configuration options when using the extract() method with a schema. It includes parameters for instructions, schema, model selection, and DOM settling.

```typescript
interface ExtractOptions<T extends z.AnyZodObject> {
  instruction?: string;
  schema?: T;
  modelName?: AvailableModel;
  modelClientOptions?: ClientOptions;
  domSettleTimeoutMs?: number;
  selector?: string;
  iframes?: boolean;
}

type ExtractResult<T> = z.infer<T>;
```

--------------------------------

### Parsing Response Body as JSON

Source: https://docs.stagehand.dev/v3/references/response

Asynchronously parses the response body as JSON. Throws an error if the body is not valid JSON. Stagehand manages the timing for body availability. Supports generic type arguments for parsing.

```typescript
await response.json<T = unknown>(): Promise<T>
```

--------------------------------

### Browser Context Management API

Source: https://docs.stagehand.dev/v3/references/context

API reference for the browser context object, which manages multiple pages (tabs) within a Stagehand instance. It provides methods for creating new pages, accessing existing pages, and managing the active page.

```APIDOC
## Browser Context Overview

The `context` object manages the browser context, which is a container for multiple pages (tabs). It provides methods for creating new pages, accessing existing pages, and managing which page is currently active.

Access the context through your Stagehand instance:

```typescript
const stagehand = new Stagehand({ env: "BROWSERBASE" });
await stagehand.init();
const context = stagehand.context;
```

## Methods

### newPage()

Create a new page (tab) in the browser.

### Method

`POST` (conceptual, as it's a method call on an existing object)

### Endpoint

`/context/newPage` (conceptual)

### Parameters

#### Query Parameters

- **url** (string) - Optional - The URL to navigate to in the new page. Defaults to "about:blank".

### Request Example

```json
{
  "url": "https://example.com"
}
```

### Response

#### Success Response (200)

- **page** (Page) - The newly created page object.

#### Response Example

```json
{
  "page": { /* Page object */ }
}
```

### pages()

Get all open pages in the browser context.

### Method

`GET` (conceptual)

### Endpoint

`/context/pages` (conceptual)

### Response

#### Success Response (200)

- **pages** (Array<Page>) - Array of all open pages, ordered from oldest to newest.

#### Response Example

```json
{
  "pages": [
    { /* Page object 1 */ },
    { /* Page object 2 */ }
  ]
}
```

### activePage()

Get the currently active page.

### Method

`GET` (conceptual)

### Endpoint

`/context/activePage` (conceptual)

### Response

#### Success Response (200)

- **page** (Page | undefined) - The most recently used page, or `undefined` if no pages exist.

#### Response Example

```json
{
  "page": { /* Active Page object */ }
}
```

### setActivePage()

Set a specific page as the active page.

### Method

`PUT` (conceptual)

### Endpoint

`/context/setActivePage` (conceptual)

### Parameters

#### Request Body

- **page** (Page) - Required - The page to set as active. Must be a page that exists in this context.

### Request Example

```json
{
  "page": { /* Page object to set as active */ }
}
```

### close()

Close the browser context and all associated pages.

### Method

`DELETE` (conceptual)

### Endpoint

`/context/close` (conceptual)

### Response

#### Success Response (200)

- **message** (string) - Confirmation of context closure.

#### Response Example

```json
{
  "message": "Browser context closed successfully."
}
```
```

--------------------------------

### Integrate MCP for Supabase Database Connection

Source: https://docs.stagehand.dev/v3/basics/agent

Connect agents to external services like Supabase databases using MCP integrations. This example demonstrates establishing a connection and using the integrated tools for data manipulation. Requires SMITHERY_API_KEY and OPENAI_API_KEY environment variables.

```typescript
import { connectToMCPServer } from "@browserbasehq/stagehand";

const supabaseClient = await connectToMCPServer(
    `https://server.smithery.ai/@supabase-community/supabase-mcp/mcp?api_key=${process.env.SMITHERY_API_KEY}`
);

const agent = stagehand.agent({
    cua: true,
    model: {
        modelName: "openai/computer-use-preview",
        apiKey: process.env.OPENAI_API_KEY
    },
    integrations: [supabaseClient],
    systemPrompt: `You can interact with Supabase databases. Use these tools to store and retrieve data.`
});

await agent.execute("Search for restaurants and save the first result to the database");
```

--------------------------------

### Execute a High-Level Task with Agent (TypeScript)

Source: https://docs.stagehand.dev/v2/basics/agent

Demonstrates the basic usage of the `agent.execute()` function in TypeScript to perform a high-level task, such as applying for a job. This is the simplest way to interact with the agent.

```typescript
agent.execute("apply for a job at browserbase")
```

--------------------------------

### Stagehand ScreenshotOptions Interface

Source: https://docs.stagehand.dev/v3/references/page

Defines the `ScreenshotOptions` interface for customizing screenshot captures. It mirrors Playwright's options and includes parameters for full page captures, clipping, image format, quality, masking, and styling.

```typescript
interface ScreenshotOptions {
  fullPage?: boolean;
  clip?: ScreenshotClip;
  type?: "png" | "jpeg";
  quality?: number;
  scale?: "css" | "device";
  animations?: "allow" | "disabled";
  caret?: "hide" | "initial";
  mask?: Locator[];
  maskColor?: string;
  style?: string;
  omitBackground?: boolean;
  timeout?: number;
  path?: string;
}
```

--------------------------------

### Track Stagehand Automation Metrics (TypeScript)

Source: https://docs.stagehand.dev/v3/configuration/observability

This code demonstrates how to retrieve and log real-time metrics for Stagehand automation tasks running in the browser environment. It shows how to access the `stagehand.metrics` object asynchronously, log initial and final metrics, and calculate key performance indicators like total token usage, execution time, and average inference time. This is crucial for understanding the performance and cost of your automated workflows.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({ env: "BROWSERBASE" });
await stagehand.init();

// Metrics are async in V3
const metrics = await stagehand.metrics;
console.log(metrics);

// Monitor during automation
const startTime = Date.now();
const initialMetrics = await stagehand.metrics;

// ... perform automation tasks
const page = stagehand.context.pages()[0];
await page.goto("https://example.com");
await stagehand.act("click the login button");
const data = await stagehand.extract({
  instruction: "extract user info",
  schema: UserSchema
});

const finalMetrics = await stagehand.metrics;
const executionTime = Date.now() - startTime;

console.log('Automation Summary:', {
  totalTokens: finalMetrics.totalPromptTokens + finalMetrics.totalCompletionTokens,
  executionTime: `${executionTime}ms`,
  avgInferenceTime: `${finalMetrics.totalInferenceTimeMs / 3}ms`,
});
```

--------------------------------

### Stagehand Error Handling and Resource Cleanup

Source: https://docs.stagehand.dev/integrations/langchain/configuration

Implements robust error handling for Stagehand agent invocations and ensures proper cleanup of Stagehand resources using a try-catch-finally block.

```javascript
try {
    const result = await agent.invoke({
        messages: [{ role: "user", content: "Navigate to invalid-url.com" }]
    });
} catch (error) {
    console.error("Automation failed:", error);
} finally {
    // Clean up resources
    await stagehand.close();
}

```

--------------------------------

### Observe Page Elements (TypeScript)

Source: https://docs.stagehand.dev/v2/basics/observe

This function discovers key elements on a page and returns structured actions (selector, method, args) that can be instantly run with 'act' or used to target 'extract'. It's useful for planning workflows, discovering available actions, and validating element existence before performing critical actions.

```typescript
page.observe("Find the login button")
```

```typescript
// Plan & validate
const buttons = await page.observe("Find the log in / sign up buttons");
```

```typescript
await page.act(buttons[0]); // No LLM!
```

```typescript
// Plan & validate
const fields = await page.observe("Find all the fields in the form");
for (const field of fields) {
  await page.act(field); // No LLM!
}
```

```typescript
// Use observe to validate elements before extraction
const [ table ] = await page.observe("Find the data table");

const { data } = await page.extract({
  instruction: "Extract data from the table",
  schema: z.object({
    data: z.string()
  }),
  selector: table.selector // Reduce context scope needed for extraction
});
```

--------------------------------

### Initialize Stagehand Instance (TypeScript)

Source: https://docs.stagehand.dev/v3/integrations/langchain/configuration

Initializes the Stagehand agent, demonstrating configurations for both local development (env: 'LOCAL') and production with Browserbase (env: 'BROWSERBASE'). Options include verbosity and caching.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

// For local development
const stagehand = new Stagehand({
    env: "LOCAL",
    verbose: 2,
    enableCaching: false,
});

// For production with Browserbase
const stagehand = new Stagehand({
    env: "BROWSERBASE",
    verbose: 1,
    enableCaching: true,
});
```

--------------------------------

### Model Configuration for Stagehand extract()

Source: https://docs.stagehand.dev/v3/migrations/v2

Demonstrates how to configure specific AI models and their client options when using the 'extract()' method in Stagehand v2 and v3. Version 3 simplifies the options object.

```typescript
const data = await page.extract({
  instruction: "extract data",
  schema: DataSchema,
  modelName: "anthropic/claude-sonnet-4-5",
  modelClientOptions: {
    apiKey: process.env.ANTHROPIC_API_KEY
  }
});
```

```typescript
const data = await stagehand.extract(
  "extract data",
  DataSchema,
  {
    model: "anthropic/claude-sonnet-4-5"
  }
);
```

--------------------------------

### Improve Accuracy with Specific Instructions in TypeScript

Source: https://docs.stagehand.dev/basics/observe

This code snippet illustrates how to improve the accuracy of `observe()` by using more specific instructions. It contrasts a general instruction with a context-rich one to guide the LLM towards the desired element.

```typescript
// More specific instructions improve accuracy
// Instead of:
// await stagehand.observe("find the button");

// Use context:
await stagehand.observe("find the red 'Delete' button in the user settings panel");
```

--------------------------------

### Define a Custom Tool with API Integration using TypeScript

Source: https://docs.stagehand.dev/v3/basics/agent

Shows how to create a custom tool that integrates with an external API, specifically SendGrid for sending emails. The `sendEmail` tool defines its input schema for recipient, subject, and body, and its execution function makes a POST request to the SendGrid API using an API key from environment variables.

```typescript
import { tool } from "ai";
import { z } from "zod/v3";

const agent = stagehand.agent({
  model: "google/gemini-2.0-flash",
  tools: {
    sendEmail: tool({
      description: 'Send an email via SendGrid',
      inputSchema: z.object({
        to: z.string().email().describe('Recipient email address'),
        subject: z.string().describe('Email subject'),
        body: z.string().describe('Email body content'),
      }),
      execute: async ({ to, subject, body }) => {
        const response = await fetch('https://api.sendgrid.com/v3/mail/send', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${process.env.SENDGRID_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            personalizations: [{ to: [{ email: to }] }],
            from: { email: 'noreply@example.com' },
            subject,
            content: [{ type: 'text/plain', value: body }],
          }),
        });

        return {
          sent: response.ok,
          messageId: response.headers.get('X-Message-Id'),
        };
      },
    }),
  },
});

await agent.execute("Fill out the contact form and send me a confirmation email at user@example.com");
```

--------------------------------

### Configure Git to Ignore Cache Directories

Source: https://docs.stagehand.dev/v3/best-practices/caching

Shows how to configure a `.gitignore` file to prevent cache directories from being accidentally committed to version control. It also demonstrates how to use negation patterns (`!`) to explicitly include specific cache directories if they need to be tracked for CI/CD consistency.

```gitignore
# .gitignore
# Don't ignore cache directories
!cache/
```

--------------------------------

### Stagehand DOM Settle Timeout Configuration

Source: https://docs.stagehand.dev/configuration/browser

Sets the `domSettleTimeout` for Stagehand, controlling how long the tool waits for the DOM to stabilize before performing actions. This is applicable to the 'BROWSERBASE' environment and can be adjusted based on page complexity for optimal performance and stability.

```javascript
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  domSettleTimeout: 3000 // Wait up to 3 seconds for DOM to settle
});
```

```javascript
// For fast, static pages
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  domSettleTimeout: 500 // Minimal wait
});

// For dynamic, animated pages
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  domSettleTimeout: 5000 // Longer wait for stability
});
```

--------------------------------

### multi_browserbase_stagehand_observe_session

Source: https://docs.stagehand.dev/v2/integrations/mcp/tools

Observe and find actionable elements in a specific browser session. Supports an optional flag to return the action to perform.

```APIDOC
## multi_browserbase_stagehand_observe_session

### Description
Observe and find actionable elements in a specific browser session.

### Method
POST

### Endpoint
/websites/stagehand_dev/multi_browserbase_stagehand_observe_session

### Parameters
#### Path Parameters
- **sessionId** (string) - Required - The session ID to use
- **instruction** (string) - Required - What to observe (e.g., "find the login button")
- **returnAction** (boolean) - Optional - Whether to return the action to perform

### Request Body
```json
{
  "sessionId": "string",
  "instruction": "string",
  "returnAction": true
}
```

### Response
#### Success Response (200)
- **elements** (array) - A list of actionable elements found.
- **action** (object) - The action to perform if `returnAction` is true.

#### Response Example
```json
{
  "elements": [
    {
      "tag": "button",
      "text": "Submit",
      "attributes": {
        "id": "submit-button"
      }
    }
  ],
  "action": {
    "tag": "button",
    "text": "Submit",
    "attributes": {
      "id": "submit-button"
    }
  }
}
```
```

--------------------------------

### Stagehand Server Actions in Next.js (TypeScript)

Source: https://docs.stagehand.dev/v3/integrations/vercel/configuration

Defines server actions for running Stagehand scripts within a Next.js application. This TypeScript code includes functions to initialize Stagehand, execute main logic, and manage Browserbase sessions.

```typescript
// 🤘 Welcome to Stagehand!
// This file is from the [Stagehand docs](https://docs.stagehand.dev/sections/examples/nextjs).

"use server";

import { Stagehand } from "@browserbasehq/stagehand";
import { z } from "zod/v3";
import { Browserbase } from "@browserbasehq/sdk";

/**
 * Run the main Stagehand script
 */
async function main(stagehand: Stagehand) {
  // You can use the `page` instance to write any Playwright code
  // For more info: https://playwright.dev/docs/pom
  const page = stagehand.context.activePage();

  // In this example, we'll get the title of the Stagehand quickstart page
  await page?.goto("https://docs.stagehand.dev/");
  await stagehand.act("click the quickstart link");
  const { title } = await stagehand.extract(
    "extract the main heading of the page",
    z.object({
      title: z.string(),
    }),
  );

  return title;
}

/**
 * Initialize and run the main() function
 */
export async function runStagehand(sessionId?: string) {
  const stagehand = new Stagehand({
    env: "BROWSERBASE",
    apiKey: process.env.BROWSERBASE_API_KEY,
    projectId: process.env.BROWSERBASE_PROJECT_ID,
    verbose: 1,
    logger: console.log,
    browserbaseSessionID: sessionId,
    disablePino: true,
  });
  await stagehand.init();
  const result = await main(stagehand);
  console.log(result);
  await stagehand.close();
}

/**
 * Start a Browserbase session
 */
export async function startBBSSession() {
  const browserbase = new Browserbase();
  const session = await browserbase.sessions.create({
    projectId: process.env.BROWSERBASE_PROJECT_ID!,
  });
  const debugUrl = await browserbase.sessions.debug(session.id);
  return {
    sessionId: session.id,
    debugUrl: debugUrl.debuggerFullscreenUrl,
  };
}
```

--------------------------------

### Concurrent Use of Stagehand and Selenium

Source: https://docs.stagehand.dev/v3/integrations/selenium

Demonstrates using Stagehand and Selenium WebDriver simultaneously on the same browser session. Stagehand is used for navigation and AI-driven content extraction, while Selenium is used for precise element interaction like searching.

```typescript
// Navigate with Stagehand
const page = stagehand.context.pages()[0];
await page.goto("https://www.google.com");

// Extract page content with Stagehand AI
const pageContent = await stagehand.extract();
console.log("Page content:", pageContent);

// Use Selenium for precise element interaction
const searchBox = await driver.findElement({ name: "q" });
await searchBox.sendKeys("Browserbase automation");
await searchBox.sendKeys(Key.RETURN);

// Wait for results
await driver.sleep(2000);

console.log("Search completed!");
```

--------------------------------

### Configure Custom Model and Settings

Source: https://docs.stagehand.dev/v3/references/stagehand

Demonstrates initializing Stagehand with a custom model configuration, including specifying a custom API key, base URL for the model endpoint, system prompt, verbosity level, and enabling self-healing. This is useful for advanced configurations or using custom LLM providers.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "LOCAL",
  model: {
    modelName: "gpt-4o",
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: "https://custom-proxy.com/v1"
  },
  systemPrompt: "You are a helpful automation assistant.",
  verbose: 2,
  selfHeal: true
});

await stagehand.init();
```

--------------------------------

### Configure DeepWiki MCP Server for Stagehand

Source: https://docs.stagehand.dev/v2/first-steps/ai-rules

This JSON configuration defines the DeepWiki MCP server, enabling deep indexing of GitHub repositories and documentation. It requires a specific URL to connect to the DeepWiki MCP service.

```json
{
  "mcpServers": {
    "deepwiki": {
      "url": "https://mcp.deepwiki.com/mcp"
    }
  }
}
```

--------------------------------

### Create Stagehand Toolkit for LangChain (TypeScript)

Source: https://docs.stagehand.dev/v3/integrations/langchain/configuration

Generates a StagehandToolkit from an initialized Stagehand instance. This toolkit provides LangChain-compatible tools for web automation tasks.

```typescript
import { StagehandToolkit } from '@langchain/community/agents/toolkits/stagehand';

const stagehandToolkit = await StagehandToolkit.fromStagehand(stagehand);
```

--------------------------------

### Define Multiple Custom Tools with TypeScript

Source: https://docs.stagehand.dev/v3/basics/agent

Illustrates defining multiple custom tools within a single agent configuration. This example includes a `searchDatabase` tool for querying records and a `calculatePrice` tool for computing totals with tax. Both tools utilize Zod for input validation and define their specific execution logic.

```typescript
import { tool } from "ai";
import { z } from "zod/v3";

const agent = stagehand.agent({
  cua: true,
  model: "anthropic/claude-sonnet-4-20250514",
  tools: {
    searchDatabase: tool({
      description: 'Search for records in the database',
      inputSchema: z.object({
        query: z.string().describe('The search query'),
        limit: z.number().optional().describe('Max results to return'),
      }),
      execute: async ({ query, limit = 10 }) => {
        const results = await db.search(query, limit);
        return { results };
      },
    }),

    calculatePrice: tool({
      description: 'Calculate the total price with tax',
      inputSchema: z.object({
        amount: z.number().describe('The base amount'),
        taxRate: z.number().describe('Tax rate as decimal (e.g., 0.08 for 8%)'),
      }),
      execute: async ({ amount, taxRate }) => {
        const total = amount * (1 + taxRate);
        return { total: total.toFixed(2) };
      },
    }),
  },
});

await agent.execute("Find products under $50 and calculate the total with 8% tax");
```

--------------------------------

### History API

Source: https://docs.stagehand.dev/v3/migrations/v2

Details the changes to the History API in Stagehand v3, noting its asynchronous nature.

```APIDOC
## History API

### Description
In Stagehand v3, the History API is now asynchronous and returns a promise.

### Method
Not applicable (Code Example)

### Endpoint
Not applicable (Code Example)

### Parameters
(Not applicable for this code example)

### Request Example
```typescript
// Stagehand v3
const history = await stagehand.history;
```

### Response
#### Success Response (200)
(Returns a promise that resolves to the history data)

#### Response Example
(Example response will vary based on history data)
```

--------------------------------

### Validate with Observe Before Extracting (TypeScript)

Source: https://docs.stagehand.dev/v2/basics/extract

Combines `page.observe()` to understand page structure with targeted extraction instructions to ensure consistent and accurate results. Helps in debugging inconsistent extraction outputs.

```typescript
// First observe to understand the page structure
const elements = await page.observe("find all product listings");
console.log("Found elements:", elements.map(e => e.description));

// Then extract with specific targeting
const products = await page.extract({
  instruction: "extract name and price from each product listing shown on the page",
  schema: z.object({
    products: z.array(z.object({
      name: z.string().describe("the product title or name"),
      price: z.string().describe("the price as displayed, including currency")
    }))
  })
});
```

--------------------------------

### POST /page/screenshot

Source: https://docs.stagehand.dev/v3/references/page

Captures a screenshot of the page with various configuration options.

```APIDOC
## POST /page/screenshot

### Description
Captures a screenshot of the page. Supports full page, clipping, different formats, and masking.

### Method
POST

### Endpoint
/page/screenshot

### Parameters
#### Request Body
- **fullPage** (boolean) - Optional - Capture the entire scrollable page. Defaults to `false`.
- **clip** (object) - Optional - Limit capture to a rectangle { x, y, width, height }. Cannot be combined with `fullPage`.
- **type** (string) - Optional - Image format: 'png' or 'jpeg'. Defaults to 'png'.
- **quality** (number) - Optional - JPEG quality (0–100). Used only when `type` is 'jpeg'.
- **scale** (string) - Optional - Rendering scale: 'css' or 'device'. Defaults to 'device'.
- **animations** (string) - Optional - Control animations: 'allow' or 'disabled'. Defaults to 'allow'.
- **caret** (string) - Optional - Control text caret visibility: 'hide' or 'initial'. Defaults to 'hide'.
- **mask** (array) - Optional - List of locators to mask.
- **maskColor** (string) - Optional - CSS color for masked overlays. Defaults to '#FF00FF'.
- **style** (string) - Optional - Additional CSS text injected before capture.
- **omitBackground** (boolean) - Optional - Make default page background transparent (PNG only). Defaults to `false`.
- **timeout** (number) - Optional - Maximum time in milliseconds to wait for capture.
- **path** (string) - Optional - File path to write the screenshot.

### Response
#### Success Response (200)
- **screenshotData** (buffer) - The binary data of the screenshot image.

#### Response Example
```json
{
  "screenshotData": "<binary image data>"
}
```
```

--------------------------------

### Extract URL Data with Schemas (TypeScript, Python)

Source: https://docs.stagehand.dev/v2/references/extract

Illustrates extracting navigation links with URLs using schemas in TypeScript (Zod) and Python (Pydantic). Includes URL validation within the schema definition.

```typescript
import { z } from 'zod';

// Schema definition
const NavigationSchema = z.object({
  links: z.array(z.object({
    text: z.string(),
    url: z.string().url()  // URL validation
  }))
});

// Extraction
const links = await page.extract({
  instruction: "extract navigation links",
  schema: NavigationSchema
});
```

```python
from pydantic import BaseModel, HttpUrl
from typing import List

# Schema definition
class NavLink(BaseModel):
    text: str
    url: HttpUrl  # URL validation

class Navigation(BaseModel):
    links: List[NavLink]

# Extraction
links = await page.extract(
    instruction="extract navigation links", 
    schema=Navigation
)
```

--------------------------------

### Locator Click Method Signature in TypeScript

Source: https://docs.stagehand.dev/v3/references/locator

Shows the signature for the `click()` method of a Locator object. It details optional parameters for specifying the mouse button and click count. The method scrolls elements into view, gets geometry, moves the mouse, and dispatches mouse events.

```typescript
await locator.click(options?: ClickOptions): Promise<void>
```

--------------------------------

### Organize Stagehand Caches by Workflow

Source: https://docs.stagehand.dev/v3/best-practices/deterministic-agent

Use distinct `cacheDir` paths when initializing Stagehand to manage caches for different agent workflows separately. This allows for better organization and prevents cache conflicts between unrelated tasks like login, checkout, or data extraction.

```typescript
// Login workflow
const loginStagehand = new Stagehand({
  env: "BROWSERBASE",
  cacheDir: "cache/login-workflow"
});

// Checkout workflow
const checkoutStagehand = new Stagehand({
  env: "BROWSERBASE",
  cacheDir: "cache/checkout-workflow"
});

// Data extraction workflow
const extractStagehand = new Stagehand({
  env: "BROWSERBASE",
  cacheDir: "cache/extraction-workflow"
});
```

--------------------------------

### Conduct Multi-site Research using TypeScript

Source: https://docs.stagehand.dev/v2/integrations/langchain/configuration

Shows how to set up a Stagehand agent for conducting research across multiple websites. The agent is instructed to visit specified competitor websites, extract pricing information, compare features and prices, and provide a summary analysis. It relies on an LLM and Stagehand toolkit for its operations.

```typescript
const researchAgent = createReactAgent({
    llm,
    tools: stagehandToolkit.tools,
});

const result = await researchAgent.invoke({
    messages: [{
        role: "user",
        content: `
                Research product pricing by:
                1. Visit competitor1.com and extract pricing info
                2. Visit competitor2.com and extract pricing info  
                3. Compare features and prices
                4. Provide summary analysis
            `
    }]
});
```

--------------------------------

### Running Custom and Deterministic Evals

Source: https://docs.stagehand.dev/v2/configuration/evals

Shows commands to run custom evaluations and deterministic end-to-end tests using the Stagehand CLI. Supports running individual tasks, entire categories, or with specific settings like environment, timeout, and model. Dependencies include the Stagehand CLI and a configured evaluation setup.

```bash
# Test your custom evaluation
evals run custom_task_name

# Run the entire custom category
evals run custom

# Run with specific settings
evals run custom_task_name -e browserbase -t 5 -m gpt-4o

# Running deterministic evals
npm run e2e
```

--------------------------------

### Track Local Automation Performance with Stagehand

Source: https://docs.stagehand.dev/v2/configuration/observability

This code example shows how to use the Stagehand SDK to monitor local automation performance and resource tracking during development. It initializes Stagehand for local environment monitoring and logs key performance metrics like execution time, token usage, and response times. Dependencies include the @browserbasehq/stagehand package for TypeScript and the stagehand library for Python.

```TypeScript
import { Stagehand } from "@browserbasehq/stagehand";

const stagehand = new Stagehand({
  env: "LOCAL",
  verbose: 1, // Monitor performance without debug noise
});

// Track local automation metrics
const startTime = Date.now();
const initialMetrics = stagehand.metrics;

// ... perform automation tasks

const finalMetrics = stagehand.metrics;
const executionTime = Date.now() - startTime;

console.log('Local Performance Summary:', {
  executionTime: `${executionTime}ms`,
  totalTokens: finalMetrics.totalPromptTokens + finalMetrics.totalCompletionTokens,
  averageResponseTime: finalMetrics.totalInferenceTimeMs / 3, // Assuming 3 operations
  tokensPerSecond: (finalMetrics.totalPromptTokens + finalMetrics.totalCompletionTokens) / (executionTime / 1000)
});
```

```Python
from stagehand import Stagehand
import time

stagehand = Stagehand(
    env="LOCAL",
    verbose=1,  # Monitor performance without debug noise
)

# Track local automation metrics
start_time = time.time()
initial_metrics = stagehand.metrics

# ... perform automation tasks

final_metrics = stagehand.metrics
execution_time = (time.time() - start_time) * 1000  # Convert to ms

print('Local Performance Summary:', {
    'execution_time': f"{execution_time:.0f}ms",
    'total_tokens': final_metrics['total_prompt_tokens'] + final_metrics['total_completion_tokens'],
    'average_response_time': final_metrics['total_inference_time_ms'] / 3,  # Assuming 3 operations
    'tokens_per_second': (final_metrics['total_prompt_tokens'] + final_metrics['total_completion_tokens']) / (execution_time / 1000)
})
```

--------------------------------

### Clear Stagehand Cache Programmatically

Source: https://docs.stagehand.dev/best-practices/caching

This code demonstrates how to programmatically clear a Stagehand cache directory before initializing a new instance. It uses Node.js's `fs.rmSync` function to recursively remove the specified cache directory. This is useful when the website's DOM structure has changed significantly, necessitating fresh LLM inference to ensure accurate action execution. The `shouldClearCache` flag controls whether the clearing operation is performed.

```typescript
import { rmSync } from 'fs';

// Clear cache before running if needed
if (shouldClearCache) {
  rmSync('cache/login-actions', { recursive: true, force: true });
}

const stagehand = new Stagehand({
  env: "BROWSERBASE",
  cacheDir: "cache/login-actions"
});

```

--------------------------------

### Extract Single Object Details using Stagehand

Source: https://docs.stagehand.dev/v3/references/extract

This snippet shows how to extract a single structured object from a web page using Stagehand's v3 API and Zod for schema definition. It requires API keys and project IDs to be set in the environment variables. The output is a JSON object matching the defined schema.

```typescript
import { Stagehand } from "@browserbasehq/stagehand";
import { z } from 'zod';

// Initialize with Browserbase (API key and project ID from environment variables)
// Set BROWSERBASE_API_KEY and BROWSERBASE_PROJECT_ID in your environment
const stagehand = new Stagehand({ env: "BROWSERBASE" });
await stagehand.init();
const page = stagehand.context.pages()[0];

await page.goto("https://example.com/product");

// Schema definition
const ProductSchema = z.object({
  name: z.string(),
  price: z.number(),
  inStock: z.boolean()
});

// Extraction with v3 API
const product = await stagehand.extract(
  "extract product details", 
  ProductSchema
);
```

--------------------------------

### Locator Class Overview

Source: https://docs.stagehand.dev/v3/references/locator

The Locator class provides precise element interaction capabilities. It resolves CSS or XPath selectors within a frame and performs low-level actions using Chrome DevTools Protocol (CDP).

```APIDOC
## Overview

The `Locator` class provides precise element interaction capabilities. It resolves CSS or XPath selectors within a frame and performs low-level actions using Chrome DevTools Protocol (CDP).

Create a locator through the page object:

```typescript
const stagehand = new Stagehand({ env: "LOCAL" });
await stagehand.init();
const page = stagehand.context.pages()[0];

// Create a locator
const button = page.locator("button.submit");
await button.click();
```

### Key Features

*   **Lazy resolution** - Selectors are resolved fresh on each action
*   **Isolated execution** - Runs in an isolated world, separate from page scripts
*   **CDP-based** - Uses Chrome DevTools Protocol for reliable interactions
*   **Automatic cleanup** - Releases remote objects automatically
*   **Iframe support** - Works seamlessly with iframes and shadow DOM
```

--------------------------------

### Extract Data with Stagehand extract() - TypeScript

Source: https://docs.stagehand.dev/v3/references/extract

Demonstrates the different method signatures for the stagehand.extract() function in TypeScript. It covers extracting raw page content, using options for targeted extraction, extracting with a string instruction, and performing schema-validated extraction with Zod.

```typescript
await stagehand.extract(): Promise<{ pageText: string }>

await stagehand.extract(options: ExtractOptions): Promise<{ pageText: string }>

await stagehand.extract(instruction: string): Promise<{ extraction: string }>

await stagehand.extract<T extends ZodTypeAny>(
  instruction: string,
  schema: T,
  options?: ExtractOptions
): Promise<z.infer<T>>
```

--------------------------------

### Configure Custom OpenAI Endpoint with Stagehand

Source: https://docs.stagehand.dev/v3/configuration/models

This snippet demonstrates how to initialize Stagehand to use a custom OpenAI endpoint by directly passing model configuration, including the model name, API key, and base URL. It bypasses the `llmClient` for direct configuration.

```typescript
const stagehand = new Stagehand({
  env: "BROWSERBASE",
  model: {
    model: "openai/gpt-5",
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: "https://custom-openai-endpoint.com/v1"
  }
});
```