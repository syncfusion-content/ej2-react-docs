---
layout: post
title: Methods in React Emoji Picker | Syncfusion
description: Learn about the methods of the Syncfusion React Emoji Picker to open, close, and focus it, and to add recently used emojis.
platform: ej2-react
control: Emoji Picker
documentation: ug
domainurl: ##DomainURL##
---

# Methods in React Emoji Picker

The following methods are available in the Emoji Picker.

| Method | Description |
|---|---|
| [`show`](https://ej2.syncfusion.com/react/documentation/api/emoji-picker/#show) | Opens the popup. |
| [`hide`](https://ej2.syncfusion.com/react/documentation/api/emoji-picker/#hide) | Closes the popup. |
| [`toggle`](https://ej2.syncfusion.com/react/documentation/api/emoji-picker/#toggle) | Opens the popup when it is closed, and closes it when it is open. |
| [`isOpen`](https://ej2.syncfusion.com/react/documentation/api/emoji-picker/#isopen) | Returns `true` when the popup is open. |
| [`focusIn`](https://ej2.syncfusion.com/react/documentation/api/emoji-picker/#focusin) | Sets the focus to the Emoji Picker. |
| [`recordRecent`](https://ej2.syncfusion.com/react/documentation/api/emoji-picker/#recordrecent) | Adds an item to the recently used emojis. |
| [`destroy`](https://ej2.syncfusion.com/react/documentation/api/emoji-picker/#destroy) | Removes the Emoji Picker and its popup from the page. |

The following example opens and closes the popup with the `show`, `hide`, and `toggle` methods.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/emoji-picker/methods/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/emoji-picker/methods/app/index.tsx %}
{% endhighlight %}
{% highlight css tabtitle="styles.css" %}
{% include code-snippet/emoji-picker/methods/styles.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/emoji-picker/methods/index" %}
