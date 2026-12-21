---
layout: post
title: AI Assistant in React Form Builder component | Syncfusion
description: Learn how to configure and enable the AI Assistant in the React Form Builder component to generate and customize forms using natural language.
platform: ej2-react
control: AI Assistant
documentation: ug
domainurl: ##DomainURL##
---

# AI Assistant in React Form Builder component

The AI Assistant supports natural-language form creation and modification in the Form Builder. Users can describe the form they need, review the generated results, and iteratively refine the form using follow-up prompts, reducing manual configuration.

The AI Assistant is an optional, injectable feature that keeps the default Form Builder bundle focused and allows applications to enable AI capabilities only when needed. Users are responsible for integrating their AI service to process prompt requests and return generated results.

![Form Builder design canvas](./images/form-builder-ai.png)

After enabling and injecting the AI Assistant module, users can open the AI Assistant from the design toolbar and enter a prompt. The AI service processes the request and automatically updates the Form Builder, enabling users to create and refine forms using natural language.

## Enable the AI Assistant

Inject the `AIAssistance` module and set `aiAssistantSettings.enable` to **true** to enable the AI Assistant. The AI Assistant button appears in the design toolbar when both conditions are met.

> The AI Assistant can be opened in either design or preview mode. The event argument's `source` property identifies the mode from which the request was initiated.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}

import { useRef } from 'react';
import {
    AIAssistance,
    AIAssistantPromptRequestArgs,
    FormBuilderComponent,
    Inject
} from '@syncfusion/ej2-react-form-builder';

function App() {
    const builderRef = useRef<FormBuilderComponent>(null);

    const onPromptRequest = async (
        args: AIAssistantPromptRequestArgs
    ): Promise<void> => {
        const response = await getAIResponse(args.prompt);

        if (args.source === 'build') {
            builderRef.current!.schema = response;
            builderRef.current!.addAIPromptResponse(
                'The form is updated.',
                true,
                true
            );
        } else {
            builderRef.current!.setPreviewFormData(response);
            builderRef.current!.addAIPromptResponse(
                'The form is filled.',
                true,
                true
            );
        }
    };

    return (
        <div id="formbuilder">
            <FormBuilderComponent
                ref={builderRef}
                schema={{
                    properties: {},
                    layout: [],
                    settings: {
                        name: 'Untitled Form',
                        width: '100%'
                    }
                }}
                aiAssistantSettings={{
                    enable: true,
                    promptSuggestions: [
                        'Create an Employee Registration form',
                        'Create an Event Registration form for a technical conference'
                    ]
                }}
                aiAssistantPromptRequest={onPromptRequest}
            >
                <Inject services={[AIAssistance]} />
            </FormBuilderComponent>
        </div>
    );
}

async function getAIResponse(prompt: string): Promise<Record<string, unknown>> {
    // Implement this function using your AI service or API.
    console.log(prompt);
    return {};
}

export default App;

{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}

import { useRef } from 'react';
import {
    AIAssistance,
    FormBuilderComponent,
    Inject
} from '@syncfusion/ej2-react-form-builder';

function App() {
    const builderRef = useRef(null);

    const onPromptRequest = async (args) => {
        const response = await getAIResponse(args.prompt);

        if (args.source === 'build') {
            builderRef.current.schema = response;
            builderRef.current.addAIPromptResponse(
                'The form is updated.',
                true,
                true
            );
        } else {
            builderRef.current.setPreviewFormData(response);
            builderRef.current.addAIPromptResponse(
                'The form is filled.',
                true,
                true
            );
        }
    };

    return (
        <div id="formbuilder">
            <FormBuilderComponent
                ref={builderRef}
                schema={{
                    properties: {},
                    layout: [],
                    settings: {
                        name: 'Untitled Form',
                        width: '100%'
                    }
                }}
                aiAssistantSettings={{
                    enable: true,
                    promptSuggestions: [
                        'Create an Employee Registration form',
                        'Create an Event Registration form for a technical conference'
                    ]
                }}
                aiAssistantPromptRequest={onPromptRequest}
            >
                <Inject services={[AIAssistance]} />
            </FormBuilderComponent>
        </div>
    );
}

async function getAIResponse(prompt) {
    // Implement this function using your AI service or API.
    console.log(prompt);
    return {};
}

export default App;

{% endhighlight %}
{% endtabs %}

In the above code, **getAIResponse** is a user-defined method that sends requests to an AI service and receives the generated responses.

## Configure the assistant

Use `aiAssistantSettings` to customize the AI Assistant interface. These settings allow users to configure the prompt placeholder, suggested prompts, predefined prompt-response pairs, banner template, and toolbar behavior.

The following example demonstrates how to configure suggested prompts to help users get started with common form creation requests:

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}

<FormBuilderComponent
    aiAssistantSettings={{
        enable: true,
        placeholder: 'Create a customer feedback form',
        promptSuggestions: [
            'Create a registration form',
            'Add contact details and consent fields'
        ],
        prompts: [
            {
                prompt: 'Create a login form',
                response: 'A login form with email, password, and submit fields'
            }
        ]
    }}
/>

{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}

<FormBuilderComponent
    aiAssistantSettings={{
        enable: true,
        placeholder: 'Create a customer feedback form',
        promptSuggestions: [
            'Create a registration form',
            'Add contact details and consent fields'
        ],
        prompts: [
            {
                prompt: 'Create a login form',
                response: 'A login form with email, password, and submit fields'
            }
        ]
    }}
/>

{% endhighlight %}
{% endtabs %}

### Configuration options

| Option | Purpose |
|---|---|
| `enable` | Enables or disables the AI Assistant feature. |
| `placeholder` | Sets the placeholder text shown in the input area. |
| `promptSuggestions` | Displays suggested natural-language prompts. |
| `prompts` | Provides predefined prompt and response pairs. |
| `bannerTemplate` | Customizes the banner content shown by the assistant. |
| `headerToolbarSettings` | Customizes the header toolbar. |
| `promptToolbarSettings` | Customizes the prompt editor toolbar. |
| `responseToolbarSettings` | Customizes the response toolbar. |
| `stopRespondingClick` | Handles cancellation of an active AI request. |

Use prompt suggestions for common scenarios, such as creating a registration form or adding contact details. Use predefined prompts when the application needs known examples or demonstration responses.

## Handle AI prompt requests

The `aiAssistantPromptRequest` event is raised when an author submits a prompt. Use the event to connect the assistant to your AI service, validate the request, and return a response.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}

import { AIAssistantPromptRequestArgs } from '@syncfusion/ej2-react-form-builder';

const onPromptRequest = (
    args: AIAssistantPromptRequestArgs
): void => {
    console.log(args.prompt);
    console.log(args.source);
};

<FormBuilderComponent
    aiAssistantSettings={{ enable: true }}
    aiAssistantPromptRequest={onPromptRequest}
/>

{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}

const onPromptRequest = (args) => {
    console.log(args.prompt);
    console.log(args.source);
};

<FormBuilderComponent
    aiAssistantSettings={{ enable: true }}
    aiAssistantPromptRequest={onPromptRequest}
/>

{% endhighlight %}
{% endtabs %}

The event arguments provide:

- `prompt`: the submitted natural-language prompt.
- `request`: the underlying prompt request.
- `source`: `build` or `preview`, which identifies where the assistant was opened.

### Connect the assistant to an AI service

The following example shows the application flow. Replace the service call with the API used by your application.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}

import { AIAssistantPromptRequestArgs } from '@syncfusion/ej2-react-form-builder';

const onPromptRequest = async (
    args: AIAssistantPromptRequestArgs
): Promise<void> => {
    const response = await getAIResponse(args.prompt);

    if (args.source === 'build') {
        builderRef.current!.schema = response;
        builderRef.current!.addAIPromptResponse(
            'The form is updated.',
            true,
            true
        );
    } else {
        builderRef.current!.setPreviewFormData(response);
        builderRef.current!.addAIPromptResponse(
            'The form is filled.',
            true,
            true
        );
    }
};

{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}

const onPromptRequest = async (args) => {
    const response = await getAIResponse(args.prompt);

    if (args.source === 'build') {
        builderRef.current.schema = response;
        builderRef.current.addAIPromptResponse(
            'The form is updated.',
            true,
            true
        );
    } else {
        builderRef.current.setPreviewFormData(response);
        builderRef.current.addAIPromptResponse(
            'The form is filled.',
            true,
            true
        );
    }
};

{% endhighlight %}
{% endtabs %}

The example calls `getAIResponse` with the submitted prompt. `getAIResponse` is an application-defined function that you must implement using your AI service or API. Use `builderRef.current.schema` to load a generated form in build mode or `setPreviewFormData` to fill the form in preview mode.

### Response behavior

Use `addAIPromptResponse` to return text or an object to the hosted assistant. The optional `isFinalUpdate` argument indicates whether the response is complete. Set `hideDialog` to `true` when the assistant dialog should close after the response is added.

```ts
if (args.source === 'build') {
    builderRef.current!.schema = response;
    builderRef.current!.addAIPromptResponse(
        'The form is updated.',
        true,
        true
    );
} else {
    builderRef.current!.setPreviewFormData(response);
    builderRef.current!.addAIPromptResponse(
        'The form is filled.',
        true,
        true
    );
}
```

