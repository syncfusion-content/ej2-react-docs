---
layout: post
title: Assist View in React AI AssistView | Syncfusion®
description: Configure the React AI AssistView assist view with prompt text, placeholders, prompt-response collections, markdown rendering, and suggestion prompts.
platform: ej2-react
control: AI AssistView
documentation: ug
domainurl: ##DomainURL##
---

# Assist View in React AI AssistView

## Setting prompt text

The [prompt](https://ej2.syncfusion.com/react/documentation/api/ai-assistview#prompt) property allows you to define initial or default text that appears in the prompt input area. This property is useful for pre-filling the input with context or guidance for users.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/assist-view/prompt-text/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/assist-view/prompt-text/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/assist-view/prompt-text" %}

## Setting prompt placeholder

The [promptPlaceholder](https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptplaceholder) property defines the placeholder text displayed in the prompt textarea when it's empty. The default placeholder text is `Ask anything...`.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/assist-view/placeholder/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/assist-view/placeholder/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/assist-view/placeholder" %}

## Prompt-response collection

The [prompts](https://ej2.syncfusion.com/react/documentation/api/ai-assistview#prompts) property enables you to initialize the component with pre-configured conversation data or retrieve the complete history of user interactions.

> The [prompts](https://ej2.syncfusion.com/react/documentation/api/ai-assistview#prompts) collection automatically stores all user inputs and corresponding AI responses generated during the session, providing a complete conversation history that can be accessed programmatically.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/assist-view/prompts/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/assist-view/prompts/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/assist-view/prompts" %}

### Update response as markdown

The AI AssistView supports rendering responses as **Markdown** content, which is automatically converted to HTML using the built-in [Markdown Converter](https://ej2.syncfusion.com/react/documentation/markdown-editor/markdown-preview). When you pass markdown-formatted text in the response, it will be displayed as formatted HTML in the AI AssistView. The streaming of markdown content happens seamlessly with built-in support for dynamic rendering.

You can use markdown syntax like **bold**, *italic*, headings, lists, code blocks, and links to format your responses.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/assist-view/markdown-prompt/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/assist-view/markdown-prompt/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/assist-view/markdown-prompt" %}

## Prompt history recall

Users can keep typing while the assistant is responding. Their messages wait in a queue, or join the running response, and users can recall earlier prompts with the keyboard.

### Message queue

The [allowMessageQueue](../api/ai-assistview#allowmessagequeue) property controls whether messages sent while a response runs wait in a queue. They are sent when the response completes. The default value is `true`. When it is `false`, a message sent while a response runs is not queued: it stays in the input, and the user sends it after the response finishes.

The [messageQueued](../api/ai-assistview#messagequeued) event fires when a message is queued. Its payload contains the `queueId`, the `text` and the `position` in the queue.

The `clearQueue` method removes the queued messages of the open conversation.

### Steering a running response

The [steering](../api/ai-assistview#steering) property controls whether messages sent while a response runs join it at the next model turn. It is `null` by default, which uses the provider's `steering` option, and that option is on by default. The `allowMessageQueue` property decides what happens to messages that do not join the response.

The [steerRequest](../api/ai-assistview#steerrequest) event fires when the user sends a message to the running response. It is used with your own back end. Without a handler for this event, such messages are queued.

### Recalling earlier prompts

Users recall earlier prompts with the arrow keys, like a terminal:

- Press ↑ in an empty input to show the previous prompt. While a prompt is shown, ↑ moves to earlier prompts when the cursor is at the start of the input.
- Press ↓ while a prompt is shown, with the cursor at the end of the input, to move to the next prompt.
- Press ↓ after the newest prompt to restore the draft that was being typed.

Typing ends recall. This behavior is built in and has no property.

### Limiting prompt length

The [promptMaxLength](../api/ai-assistview#promptmaxlength) property sets the longest prompt, in characters, that can be sent. A longer text shows a message, and the Send button stays disabled. The default value of `0` uses the server's limit, or 32000 characters when the server sets none.

## Configuring prompt suggestions

The [promptSuggestions](https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptsuggestions) property provides users with helpful suggestions that can appear initially or on-demand. These suggestions help users formulate better prompts and discover available functionality, enhancing the overall user experience.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/assist-view/suggestions/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/assist-view/suggestions/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/assist-view/suggestions" %}

### Customizing suggestions header

The [promptSuggestionsHeader](https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptsuggestionsheader) property allows you to set a descriptive header text that appears above the prompt suggestions.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/assist-view/suggestion-header/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/assist-view/suggestion-header/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/assist-view/suggestion-header" %}

## Customizing user avatar appearance

The [promptIconCss](https://ej2.syncfusion.com/react/documentation/api/ai-assistview#prompticoncss) property enables customization of the user avatar icon that appears alongside user prompts.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/assist-view/prompt-icon/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/assist-view/prompt-icon/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/assist-view/prompt-icon" %}

## Adding assistant icon

The [assistantIcon](https://ej2.syncfusion.com/react/documentation/api/ai-assistview#assistanticon) property allows customization of the AI assistant icon that appears alongside AI responses. It accepts an image URL or icon CSS classes. When empty, the default AI AssistView icon is shown.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/assist-view/response-icon/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/assist-view/response-icon/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/assist-view/response-icon" %}

## Show or hide clear button

The [showClearButton](https://ej2.syncfusion.com/react/documentation/api/ai-assistview#showclearbutton) property controls the visibility of the clear button in the prompt input area. By default, its value is `false`, When the clear button is clicked, only the current prompt text is cleared, while the conversation history remains intact.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/assist-view/clearbtn/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/assist-view/clearbtn/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/assist-view/clearbtn" %}

## Enable scroll to bottom icon

You can use the [enableScrollToBottom](../api/ai-assistview#enablescrolltobottom) property to show or hide the scroll-to-bottom indicator. By default, this property is `true`. When enabled, a floating icon/button appears when the user scrolls away from the bottom of the conversation. Clicking this icon smoothly scrolls the view to the bottom to display the latest response.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/assist-view/scroll-to-bottom/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/assist-view/scroll-to-bottom/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/assist-view/scroll-to-bottom" %}