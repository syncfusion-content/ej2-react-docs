---
layout: post
title: Toolbar Items in React AI AssistView | Syncfusion®
description: Add and customize footer, response, and prompt toolbar items in the React AI AssistView using built-in and custom items with click event handling.
platform: ej2-react
control: AI AssistView
documentation: ug
domainurl: ##DomainURL##
---

# Toolbar Items in React AI AssistView

You can render the AI AssistView toolbar items by using the `items` property in the [toolbarSettings](https://ej2.syncfusion.com/react/documentation/api/ai-assistview#toolbarsettings), [responseToolbarSettings](https://ej2.syncfusion.com/react/documentation/api/ai-assistview#responsetoolbarsettings), [promptToolbarSettings](https://ej2.syncfusion.com/react/documentation/api/ai-assistview#prompttoolbarsettings) & [footerToolbarSettings](https://ej2.syncfusion.com/react/documentation/api/ai-assistview#footertoolbarsettings) properties.

## Configure footer toolbar

By default, the footer toolbar renders the `send`, if attachment is enabled the `attachment` item will also be rendered which allows users to send the prompt text or attach files as needed.

In the following example, AI AssistView component rendered with footer toolbar items such as `send` and `attachment` icons.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/file-attachments/enable-attachment/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/file-attachments/enable-attachment/app/index.tsx %}
{% endhighlight %}
{% endtabs %}
       
{% previewsample "page.domainurl/code-snippet/ai-assistview/file-attachments/enable-attachment" %}

### Toolbar positioning

You can use the [toolbarPosition](https://ej2.syncfusion.com/react/documentation/api/ai-assistview/footerToolbarSettings#toolbarPosition) property to customize footer toolbar position. It has two modes such as `Inline`, and `Bottom`. By default, the toolbarPosition is `Bottom`.

By settings toolbarPosition as `Bottom`, footer items will be rendered at the bottom with a dedicated footer area .

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/toolbar-items/footer-position/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/toolbar-items/footer-position/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/toolbar-items/footer-position" %}

### Adding custom items

You can use the [footerToolbarSettings](https://ej2.syncfusion.com/react/documentation/api/ai-assistview#footertoolbarsettings) property to add custom items for the footer toolbar in the AI AssistView. The custom items will be added with the existing built-in items in the footer toolbar.

> To know more about the items, please refer to the [items](#items) section.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/toolbar-items/footer-settings/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/toolbar-items/footer-settings/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/toolbar-items/footer-settings" %}

### Item click

The [itemClick](https://ej2.syncfusion.com/react/documentation/api/ai-assistview/footerToolbarSettings#itemclick) event is triggered when the footer toolbar item is clicked.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/toolbar-items/footer-itemClick/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/toolbar-items/footer-itemClick/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/toolbar-items/footer-itemClick" %}

## Adding header toolbar items

### Items

The AI AssistView toolbar's can be rendered by defining an array of items. Items can be constructed with the following built-in command types or item template.

#### Adding iconCss

You can customize toolbar icons by using the [iconCss](https://ej2.syncfusion.com/react/documentation/api/ai-assistview/toolbarItemModel#iconcss) property.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/toolbar-items/align/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/toolbar-items/align/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/toolbar-items/align" %}

#### Setting item type

You can change the toolbar item type by using the [`type`](https://ej2.syncfusion.com/react/documentation/api/ai-assistview/toolbarItemModel#type) property. The `type` supports three types of items such as `Button`, `Separator` and `Input`. By default, the type is `Button`.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/toolbar-items/item-type/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/toolbar-items/item-type/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/toolbar-items/item-type" %}

#### Setting text

You can use the [text](https://ej2.syncfusion.com/react/documentation/api/ai-assistview/toolbarItemModel#text) property to set the text for toolbar items.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/toolbar-items/text/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/toolbar-items/text/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/toolbar-items/text" %}

#### Show or hide toolbar item

You can use the [visible](https://ej2.syncfusion.com/react/documentation/api/ai-assistview/toolbarItemModel#visible) property to specify whether to show or hide toolbar items. By default, the value is `true`.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/toolbar-items/visible/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/toolbar-items/visible/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/toolbar-items/visible" %}

#### Setting disabled

You can use the [disabled](https://ej2.syncfusion.com/react/documentation/api/ai-assistview/toolbarItemModel#disabled) property to disable toolbar items. By default, the value is `false`.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/toolbar-items/disabled/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/toolbar-items/disabled/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/toolbar-items/disabled" %}

#### Setting tooltip text

You can use the [tooltip](https://ej2.syncfusion.com/react/documentation/api/ai-assistview/toolbarItemModel#tooltip) property to specify tooltip text displayed when hovering over toolbar items.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/toolbar-items/tooltip/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/toolbar-items/tooltip/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/toolbar-items/tooltip" %}

#### Setting custom CSS classes

You can use the [cssClass](https://ej2.syncfusion.com/react/documentation/api/ai-assistview/toolbarItemModel#cssclass) property to apply custom styling to toolbar items.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/toolbar-items/cssClass/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/toolbar-items/cssClass/app/index.tsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.css" %}
{% include code-snippet/ai-assistview/toolbar-items/cssClass/index.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/toolbar-items/cssClass" %}

#### Setting alignment

You can change the alignment of toolbar items by using the [`align`](https://ej2.syncfusion.com/react/documentation/api/ai-assistview/toolbarItemModel#align) property. It supports three types of alignments such as `Left`, `Center` and `Right`. By default, the value is `Left`.

In the following example, toolbar item type is set with `Right`.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/toolbar-items/align/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/toolbar-items/align/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/toolbar-items/align" %}

#### Setting template

You can use the [template](https://ej2.syncfusion.com/react/documentation/api/ai-assistview/toolbarItemModel#template) property to add custom toolbar items with complex content in the AI AssistView.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/toolbar-items/template/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/toolbar-items/template/app/index.tsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.css" %}
{% include code-snippet/ai-assistview/toolbar-items/template/index.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/toolbar-items/template" %}

### Item clicked

The [itemClicked](https://ej2.syncfusion.com/react/documentation/api/ai-assistview/toolbarSettings#itemclicked) event is triggered when header toolbar items are clicked.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/toolbar-items/itemClick/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/toolbar-items/itemClick/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/toolbar-items/itemClick" %}

## Built-in toolbar items

### Prompt

By default, the prompt toolbar renders the built-in items such as `edit` and `copy` items. These allow users to edit the prompt text or copy as needed.

In the following example, AI AssistView component rendered with built-in toolbar items such as `edit` and `copy` items.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/assist-view/prompts/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/assist-view/prompts/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/assist-view/prompts" %}

#### Setting width

You can use the [width](https://ej2.syncfusion.com/react/documentation/api/ai-assistview/promptToolbarSettings#width) property to set the width of the prompt toolbar in the AI AssistView.

#### Item clicked

The [itemClicked](https://ej2.syncfusion.com/react/documentation/api/ai-assistview/promptToolbarSettings#itemclicked) event is triggered when the prompt toolbar item is clicked.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/toolbar-items/prompt-itemClick/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/toolbar-items/prompt-itemClick/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/toolbar-items/prompt-itemClick" %}

### Response

By default, the response toolbar renders the built-in items like `copy`, `like`, and `dislike` items to perform response copy and perform rating actions.

In the following example, AI AssistView renders with built-in toolbar items.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/assist-view/prompts/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/assist-view/prompts/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/assist-view/prompts" %}

#### Setting width

You can use the [width](https://ej2.syncfusion.com/react/documentation/api/ai-assistview/responseToolbarSettings#width) property to set the width of the response toolbar in the AI AssistView.

#### Item clicked

The [itemClicked](https://ej2.syncfusion.com/react/documentation/api/ai-assistview/responseToolbarSettings#itemclicked) event is triggered when the response toolbar item is clicked.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/toolbar-items/response-itemClick/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/toolbar-items/response-itemClick/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/toolbar-items/response-itemClick" %}

### Response feedback

Response feedback lets users rate each response as helpful or unhelpful. A negative rating can include the reasons and a comment, so the feedback tells you what went wrong.

The [enableFeedback](../api/ai-assistview#enablefeedback) property controls whether users can rate responses. The default value is `true`. Set it to `false` to hide the rating actions.

The rating is stored on the response in the [prompts](../api/ai-assistview#prompts) collection:

| Field | Description |
|---|---|
| `isResponseHelpful` | `true` when the response was rated helpful, `false` when it was rated unhelpful, and `null` when it was not rated. |
| `feedbackReasons` | Reasons of an unhelpful rating: `notFactual`, `didntFollow`, `wrongTool`, `tooLong` or `formatting`. |
| `feedbackComment` | Free text the user added to the rating. |

Set these fields when you load a conversation to show an earlier rating. The [responseFeedback](../api/ai-assistview#responsefeedback) event fires when the user rates a response, and reports new ratings. Use it to send the rating to your own analytics or to your back end.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/toolbar-items/response-feedback/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/toolbar-items/response-feedback/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/toolbar-items/response-feedback" %}

### Regenerate responses

The AI AssistView allows users to `regenerate` responses to request a new response for the same prompt. The navigation buttons with `previous` and `next` buttons are rendered along with a response (e.g., `1 / 3`) allowing users to navigate between all regenerated responses for the prompt.

> The navigation UI appears automatically once more than one response is available for a prompt either re-generated or preloaded using the `regeneratedResponses` property in prompts collection.

#### Adding regenerate item

You can enable the regenerate button by adding the `e-assist-regenerate` icon to the `items` collection of the [responseToolbarSettings](https://ej2.syncfusion.com/react/documentation/api/ai-assistview#responsetoolbarsettings) property.

#### Adding regenerated response

When regenerated, it triggers the [promptRequest](https://ej2.syncfusion.com/react/documentation/api/ai-assistview#promptrequest) event with the existing prompt, enabling you to call your preferred AI service again and update the response using the [addPromptResponse](https://ej2.syncfusion.com/react/documentation/api/ai-assistview#addpromptresponse) method.

In the following example, AI AssistView is rendered with the built-in `regenerate` toolbar item in the response toolbar.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/toolbar-items/regenerate-response/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/toolbar-items/regenerate-response/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/toolbar-items/regenerate-response" %}

#### Pre-loading regenerated responses

You can use the [regeneratedResponses](https://ej2.syncfusion.com/react/documentation/api/ai-assistview/promptModel#regeneratedresponses) property in the `prompts` property collection to pre-load multiple responses for a prompt at the initial render, without requiring the user to trigger the regenerate action. Users can navigate between the pre-loaded responses using the `previous` and `next` buttons in the response navigation UI.

In the following example, the `regeneratedResponses` property is used to pre-load multiple responses for a prompt.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/toolbar-items/regenerate-preload/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/toolbar-items/regenerate-preload/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/toolbar-items/regenerate-preload" %}

## Adding custom toolbar items

You can also add custom toolbar items in the AI AssistView by using the [toolbarSettings](https://ej2.syncfusion.com/react/documentation/api/ai-assistview#toolbarsettings), [responseToolbarSettings](https://ej2.syncfusion.com/react/documentation/api/ai-assistview#responsetoolbarsettings) & [promptToolbarSettings](https://ej2.syncfusion.com/react/documentation/api/ai-assistview#prompttoolbarsettings) properties.

### Prompt

You can use the [promptToolbarSettings](https://ej2.syncfusion.com/react/documentation/api/ai-assistview#prompttoolbarsettings) property to add custom items for the prompt toolbar in the AI AssistView.

> To know more about the items, please refer to the [Items](https://ej2.syncfusion.com/react/documentation/api/ai-assistview/promptToolbarSettings#items) section.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/toolbar-items/prompt-settings/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/toolbar-items/prompt-settings/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/toolbar-items/prompt-settings" %}

### Adding custom response toolbar items

You can use the [responseToolbarSettings](https://ej2.syncfusion.com/react/documentation/api/ai-assistview#responsetoolbarsettings) property to add custom items alongside or replace the built-in response toolbar items.

> To know more about the items, please refer to the [Items](https://ej2.syncfusion.com/react/documentation/api/ai-assistview/responseToolbarSettings#items) section.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ai-assistview/toolbar-items/response-settings/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ai-assistview/toolbar-items/response-settings/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/toolbar-items/response-settings" %}

#### Item clicked

The [itemClicked](https://ej2.syncfusion.com/react/documentation/api/ai-assistview/promptToolbarSettings#itemclicked) event is triggered when custom toolbar items are clicked. This event applies to both prompt and response toolbar items.