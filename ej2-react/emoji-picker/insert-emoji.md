---
layout: post
title: Insert an emoji into a text area in React Emoji Picker | Syncfusion
description: Learn how to insert the emoji selected in the Syncfusion React Emoji Picker at the caret position of a text area.
platform: ej2-react
control: Emoji Picker
documentation: ug
domainurl: ##DomainURL##
---

# Insert an emoji into a text area in React Emoji Picker

The Emoji Picker does not insert the selected item by itself. Your application decides where the item goes, using the [`select`](https://ej2.syncfusion.com/react/documentation/api/emoji-picker/#select) event. This section shows how to insert the selected emoji at the caret position of a text area.

1. Store the caret position when the text area loses the focus, because the focus moves to the popup when it opens.
2. In the `select` event, insert `args.item.value` at the stored position with the `setRangeText` method of the text area.
3. Set the [`focusOnClose`](https://ej2.syncfusion.com/react/documentation/api/emoji-picker/#focusonclose) property to `false`, and move the focus back to the text area in the [`close`](https://ej2.syncfusion.com/react/documentation/api/emoji-picker/#close) event, so the user can continue typing.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/emoji-picker/insert-emoji/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/emoji-picker/insert-emoji/app/index.tsx %}
{% endhighlight %}
{% highlight css tabtitle="styles.css" %}
{% include code-snippet/emoji-picker/insert-emoji/styles.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/emoji-picker/insert-emoji/index" %}

> For a `contenteditable` element, store the selection `Range` instead of the caret position, and insert a text node with the emoji into the range.
