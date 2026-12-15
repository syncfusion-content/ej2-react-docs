---
layout: post
title: Getting Started with React AI AssistView | Syncfusion®
description: Learn how to set up the Syncfusion React AI AssistView component, including React version requirements, local development setup, and a basic example.
platform: ej2-react
control: AI AssistView
documentation: ug
domainurl: ##DomainURL##
---

# Getting Started with React AI AssistView

This section explains the steps required to create a simple [React AI AssistView](https://www.syncfusion.com/react-components/react-ai-assistview) component and demonstrate its basic usage in a React environment.

To get started quickly with the React AI AssistView component, you can check out this video tutorial:
{% youtube "https://www.youtube.com/watch?v=rwXanLEHdFU" %}

## Prerequisites

| Requirement | Version |
|-------------|---------|
| React | 15.5.4 or higher |
| Node.js | 14.0.0 or above |
| Yarn (optional) | 0.25 or above |

### React supported versions

| React version | Minimum Syncfusion React Data AI AssistView version |
| ------------- | ------------------------------------------- |
| [React v19](https://react.dev/blog/2024/12/05/react-19) | 29.1.33 and above |
| [React v18](https://reactjs.org/blog/2022/03/29/react-v18.html) | 20.2.36 and above |
| [React v17](https://reactjs.org/blog/2020/10/20/react-v17.html) | 18.3.50 and above |
| [React v16](https://reactjs.org/blog/2017/09/26/react-v16.0.html) | 16.2.45 and above |

### Browser support

| Browser | Supported versions |
|---|---|
| Chrome | Latest |
| Firefox | Latest |
| Opera | Latest |
| Edge | 13+ |
| Internet Explorer (IE) | 11+ |
| Safari | 9+ |
| iOS Safari | 9+ |
| Android Browser / Chrome for Android | 4.4+ |
| Windows Mobile | IE 11+ |


## Setup for local development

Easily set up a React application using `create-vite-app`, which provides a faster development environment, smaller bundle sizes, and optimized builds compared to traditional tools like `create-react-app`. For detailed steps, refer to the Vite [installation instructions](https://vitejs.dev/guide). Vite sets up your environment using JavaScript and optimizes your application for production.

> **Note:**  To create a React application using `create-react-app`, refer to this [documentation](https://ej2.syncfusion.com/react/documentation/getting-started/create-app) for more details.

To create a new React application, run one of the following commands based on your preferred language:

***React with JavaScript***

```bash
npx create-vite@latest my-app -- --template react
```

***React with TypeScript***

```bash
npx create-vite@latest my-app -- --template react-ts
```

During the setup process, the CLI will prompt you for a few configuration options. Select the following:

- **Which linter to use?** → **ESLint**
- **Install with npm and start now?** → **Yes**

Selecting **Yes** automatically installs the project dependencies and starts the development server.

After verifying that the application starts successfully, terminate the development server in the terminal and proceed to the next step.

Then, navigate to the project directory:

```bash
cd my-app
```

## Adding React AI AssistView packages

To install the AI AssistView package, use the following command:

```bash
npm install @syncfusion/ej2-react-interactive-chat --save
```

## Adding CSS reference

Themes for Syncfusion<sup style="font-size:70%">&reg;</sup> AI AssistView component can be applied using CSS files provided through [npm theme packages](https://www.npmjs.com/package/@syncfusion/ej2-tailwind3-theme). For available themes, refer to the [Themes](https://ej2.syncfusion.com/react/documentation/appearance/theme) documentation.

Install the **Tailwind 3** theme package using the following command:

{% tabs %}
{% highlight bash tabtitle="npm" %}

npm install @syncfusion/ej2-tailwind3-theme --save

{% endhighlight %}
{% endtabs %}

Then add the following CSS reference to the **src/App.css** file:

{% tabs %}
{% highlight css tabtitle="App.css" %}

@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/ai-assistview/index.css";

{% endhighlight %}
{% endtabs %}

## Adding AI AssistView component

The AI AssistView code should be added to the **src/App.tsx** file.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/ai-assistview/getting-started/app/index.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/ai-assistview/getting-started/app/index.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/getting-started" %}

## Run the application

With the configuration complete, run the application to see the AI AssistView component rendered in your browser.

```
npm run dev
```
> **Note:** Starting from version 33.1x, when a user submits a prompt to the AI AssistView, the component automatically scrolls and focuses on the latest prompt and response. This behavior eliminates the need for users to manually scroll down to see the new response, ensuring they always view the most recent AI response without interruption. Prior to version 33.1x, the previous responses remained visible when new responses were added.

## Registering your Syncfusion License

Generate a license key from the [Syncfusion License Dashboard](https://www.syncfusion.com/account/downloads) and register it before rendering your React application:

```ts
import { registerLicense } from '@syncfusion/ej2-base';

registerLicense('YOUR_LICENSE_KEY');
```

> **Note:** A valid Syncfusion license is required for production use. Without a valid license, a trial license warning message will be displayed.

## Configure suggestions and asynchronous responses

The AI AssistView component can be configured to guide user interactions and provide dynamic content from an AI backend.

*   **[promptSuggestions](https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptsuggestions)**: Use this property to display a list of predefined suggestion chips that users can click to submit a prompt.
*   **[promptRequest](https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptrequest)**: This event is triggered when a user sends a prompt. You can use its event handler to make an asynchronous API call to an AI service and stream the response back to the component.

The following example demonstrates how to define prompt suggestions and handle the `promptRequest` event to simulate fetching a response from a backend.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/ai-assistview/defaultprompts/app/index.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/ai-assistview/defaultprompts/app/index.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/defaultprompts" %}

### Production build

To create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Configure AI Providers

The AI AssistView sends each prompt to an AI provider. Every provider ships in the `@syncfusion/ej2-react-interactive-chat` package, so no extra package is needed. Create a provider instance and assign it to the [provider](../api/ai-assistview#provider) property of the `AIAssistViewComponent`.

Each server-side provider needs a server endpoint that holds the API key. The provider classes need no vendor SDK; the Amazon Bedrock route is the exception and imports the AWS SDK. Chrome AI runs on the device and needs no endpoint. Check `ChromeAIProvider.isSupported()` before you use it, because only supported browsers offer the built-in model.

### Add a server endpoint

The `url` of a provider is a route on your server. The provider posts the request body of the AI service to `url` plus the service path, for example `/messages` for Anthropic and `/chat/completions` for OpenAI-compatible services. The endpoint adds the API key, sends the body to the service and streams the answer back, so the key never reaches the browser. The following endpoints are Next.js route handlers. The `params` Promise in the dynamic routes needs Next.js 15 or later. Except for Amazon Bedrock, the route forwards the upstream stream unchanged. The Bedrock route converts the AWS event stream into server-sent events, which is the format the provider reads.

Choose the provider:

{% tabs %}
{% highlight ts tabtitle="OpenAI" %}
// /app/ai/openai/responses/route.ts
export const maxDuration = 30;

export async function POST(req: Request) {
  const upstream = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: await req.text(),
    signal: req.signal,
  });
  return new Response(upstream.body, {
    status: upstream.status,
    headers: { "Content-Type": upstream.headers.get("content-type") ?? "text/event-stream" },
  });
}
{% endhighlight %}
{% highlight ts tabtitle="OpenAI-compatible" %}
// /app/ai/groq/chat/completions/route.ts
// Groq is shown. For Azure OpenAI, Fireworks, Mistral, DeepSeek, xAI or OpenRouter,
// change the service URL and the key.
export const maxDuration = 30;

export async function POST(req: Request) {
  const upstream = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
    },
    body: await req.text(),
    signal: req.signal,
  });
  return new Response(upstream.body, {
    status: upstream.status,
    headers: { "Content-Type": upstream.headers.get("content-type") ?? "text/event-stream" },
  });
}
{% endhighlight %}
{% highlight ts tabtitle="Anthropic" %}
// /app/ai/anthropic/messages/route.ts
export const maxDuration = 30;

export async function POST(req: Request) {
  const upstream = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": process.env.ANTHROPIC_API_KEY!,
      "anthropic-version": "2023-06-01",
    },
    body: await req.text(),
    signal: req.signal,
  });
  return new Response(upstream.body, {
    status: upstream.status,
    headers: { "Content-Type": upstream.headers.get("content-type") ?? "text/event-stream" },
  });
}
{% endhighlight %}
{% highlight ts tabtitle="Gemini" %}
// /app/ai/gemini/[model]/route.ts
// The provider posts to /ai/gemini/<model>:streamGenerateContent
export const maxDuration = 30;

export async function POST(
  req: Request,
  { params }: { params: Promise<{ model: string }> },
) {
  const { model } = await params;
  if (!/^[\w.-]+:streamGenerateContent$/.test(model)) {
    return new Response("Unknown route", { status: 404 });
  }
  const upstream = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}?alt=sse`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": process.env.GEMINI_API_KEY!,
      },
      body: await req.text(),
      signal: req.signal,
    },
  );
  return new Response(upstream.body, {
    status: upstream.status,
    headers: { "Content-Type": upstream.headers.get("content-type") ?? "text/event-stream" },
  });
}
{% endhighlight %}
{% highlight ts tabtitle="Cohere" %}
// /app/ai/cohere/chat/route.ts
export const maxDuration = 30;

export async function POST(req: Request) {
  const upstream = await fetch("https://api.cohere.com/v2/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.COHERE_API_KEY}`,
    },
    body: await req.text(),
    signal: req.signal,
  });
  return new Response(upstream.body, {
    status: upstream.status,
    headers: { "Content-Type": upstream.headers.get("content-type") ?? "text/event-stream" },
  });
}
{% endhighlight %}
{% highlight ts tabtitle="Amazon Bedrock" %}
// npm install @aws-sdk/client-bedrock-runtime
// /app/ai/bedrock/[modelId]/converse-stream/route.ts
import {
  BedrockRuntimeClient,
  ConverseStreamCommand,
} from "@aws-sdk/client-bedrock-runtime";

export const maxDuration = 30;

const client = new BedrockRuntimeClient({ region: process.env.AWS_REGION });

export async function POST(
  req: Request,
  { params }: { params: Promise<{ modelId: string }> },
) {
  const { modelId } = await params;
  const body = await req.json();
  const response = await client.send(
    new ConverseStreamCommand({ ...body, modelId: decodeURIComponent(modelId) }),
    { abortSignal: req.signal },
  );

  // The provider reads server-sent events: one event per Bedrock stream event.
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      for await (const event of response.stream!) {
        const [name, payload] = Object.entries(event)[0];
        controller.enqueue(encoder.encode(`event: ${name}\ndata: ${JSON.stringify(payload)}\n\n`));
      }
      controller.close();
    },
  });
  return new Response(stream, { headers: { "Content-Type": "text/event-stream" } });
}
{% endhighlight %}
{% endtabs %}

> **Note:** The request body and the tools come from the browser, so treat them as untrusted input. Authenticate the endpoint, and limit the size and rate of requests, before you deploy.

Pass the provider class and the `url` that match each route:

| Provider class | Route file | `url` to pass |
|---|---|---|
| `OpenAIProvider` | `app/ai/openai/responses/route.ts` | `/ai/openai/responses`, called directly |
| `OpenAICompatibleProvider` | `app/ai/groq/chat/completions/route.ts` | `/ai/groq`, with `/chat/completions` appended |
| `AnthropicProvider` | `app/ai/anthropic/messages/route.ts` | `/ai/anthropic`, with `/messages` appended |
| `GeminiProvider` | `app/ai/gemini/[model]/route.ts` | `/ai/gemini`, with `/<model>:streamGenerateContent` appended |
| `CohereProvider` | `app/ai/cohere/chat/route.ts` | `/ai/cohere`, with `/chat` appended |
| `BedrockProvider` | `app/ai/bedrock/[modelId]/converse-stream/route.ts` | `/ai/bedrock`, with `/<model>/converse-stream` appended |

### Define environment variables

Add the credentials of your provider to **.env.local** in the project root. The server endpoints above read these names. Replace the placeholder values with your own keys, and do not commit the file to source control.

{% tabs %}
{% highlight bash tabtitle="OpenAI" %}
OPENAI_API_KEY="your-openai-api-key"
{% endhighlight %}
{% highlight bash tabtitle="Groq" %}
GROQ_API_KEY="your-groq-api-key"
{% endhighlight %}
{% highlight bash tabtitle="Anthropic" %}
ANTHROPIC_API_KEY="your-anthropic-api-key"
{% endhighlight %}
{% highlight bash tabtitle="Gemini" %}
GEMINI_API_KEY="your-gemini-api-key"
{% endhighlight %}
{% highlight bash tabtitle="Cohere" %}
COHERE_API_KEY="your-cohere-api-key"
{% endhighlight %}
{% highlight bash tabtitle="AWS" %}
AWS_ACCESS_KEY_ID="your-aws-access-key-id"
AWS_SECRET_ACCESS_KEY="your-aws-secret-access-key"
AWS_REGION="us-east-1"
{% endhighlight %}
{% highlight bash tabtitle="Chrome AI" %}
# No environment variables. Chrome AI runs in the browser and needs no API key.
{% endhighlight %}
{% endtabs %}

### React component examples

Create the provider with the `url` of its server endpoint, and assign it to the `provider` property of `AIAssistViewComponent`. Each example below is the complete **src/App.tsx** file for that provider.

{% tabs %}
{% highlight ts tabtitle="OpenAI" %}
import { AIAssistViewComponent, OpenAIProvider } from '@syncfusion/ej2-react-interactive-chat';

const provider = new OpenAIProvider({
    url: '/ai/openai/responses',
    defaultModel: 'gpt-5-mini'
});

function App() {
    return (
        // specifies the tag for render the AI AssistView component
        <AIAssistViewComponent id="aiAssistView" provider={provider} height="450px"></AIAssistViewComponent>
    );
}

export default App;
{% endhighlight %}
{% highlight ts tabtitle="Groq" %}
import { AIAssistViewComponent, OpenAICompatibleProvider } from '@syncfusion/ej2-react-interactive-chat';

// Groq uses the OpenAI-compatible Chat Completions API. The provider appends /chat/completions to the url.
const provider = new OpenAICompatibleProvider({
    url: '/ai/groq',
    defaultModel: 'llama-3.3-70b-versatile'
});

function App() {
    return (
        // specifies the tag for render the AI AssistView component
        <AIAssistViewComponent id="aiAssistView" provider={provider} height="450px"></AIAssistViewComponent>
    );
}

export default App;
{% endhighlight %}
{% highlight ts tabtitle="Anthropic" %}
import { AIAssistViewComponent, AnthropicProvider } from '@syncfusion/ej2-react-interactive-chat';

const provider = new AnthropicProvider({
    url: '/ai/anthropic',
    defaultModel: 'claude-sonnet-4-5'
});

function App() {
    return (
        // specifies the tag for render the AI AssistView component
        <AIAssistViewComponent id="aiAssistView" provider={provider} height="450px"></AIAssistViewComponent>
    );
}

export default App;
{% endhighlight %}
{% highlight ts tabtitle="Gemini" %}
import { AIAssistViewComponent, GeminiProvider } from '@syncfusion/ej2-react-interactive-chat';

const provider = new GeminiProvider({
    url: '/ai/gemini',
    defaultModel: 'gemini-2.5-flash'
});

function App() {
    return (
        // specifies the tag for render the AI AssistView component
        <AIAssistViewComponent id="aiAssistView" provider={provider} height="450px"></AIAssistViewComponent>
    );
}

export default App;
{% endhighlight %}
{% highlight ts tabtitle="Cohere" %}
import { AIAssistViewComponent, CohereProvider } from '@syncfusion/ej2-react-interactive-chat';

const provider = new CohereProvider({
    url: '/ai/cohere',
    defaultModel: 'command-a-03-2025'
});

function App() {
    return (
        // specifies the tag for render the AI AssistView component
        <AIAssistViewComponent id="aiAssistView" provider={provider} height="450px"></AIAssistViewComponent>
    );
}

export default App;
{% endhighlight %}
{% highlight ts tabtitle="Amazon Bedrock" %}
import { AIAssistViewComponent, BedrockProvider } from '@syncfusion/ej2-react-interactive-chat';

const provider = new BedrockProvider({
    url: '/ai/bedrock',
    defaultModel: 'us.anthropic.claude-sonnet-4-5-20250929-v1:0'
});

function App() {
    return (
        // specifies the tag for render the AI AssistView component
        <AIAssistViewComponent id="aiAssistView" provider={provider} height="450px"></AIAssistViewComponent>
    );
}

export default App;
{% endhighlight %}
{% highlight ts tabtitle="Chrome AI" %}
import { AIAssistViewComponent, ChromeAIProvider } from '@syncfusion/ej2-react-interactive-chat';

// Chrome AI needs no server endpoint and no API key. Check support before you render the component.
const provider = new ChromeAIProvider();

function App() {
    if (!ChromeAIProvider.isSupported()) {
        return <p>Chrome built-in AI is not available in this browser.</p>;
    }
    return (
        // specifies the tag for render the AI AssistView component
        <AIAssistViewComponent id="aiAssistView" provider={provider} height="450px"></AIAssistViewComponent>
    );
}

export default App;
{% endhighlight %}
{% endtabs %}

## Troubleshooting

- **AI AssistView not rendering styles:** Ensure the theme CSS is imported in `App.css` and that you removed the default Vite CSS in `index.css`.
- **Trial license warning banner:** Register a license key via `registerLicense()` from `@syncfusion/ej2-base`.
- **Port 5173 already in use:** Stop the conflicting process or run Vite on a different port with `npm run dev -- --port 3000`.
