---
layout: post
title: Recently used emojis in React Emoji Picker | Syncfusion
description: Learn how the Syncfusion React Emoji Picker shows recently used emojis and how to keep them across page loads with persistence.
platform: ej2-react
control: Emoji Picker
documentation: ug
domainurl: ##DomainURL##
---

# Recently used emojis in React Emoji Picker

The Emoji Picker keeps track of the items that you select and shows them as the first category, **Recently Used**. This gives quick access to the emojis that are used most often.

## Show recent emojis

The recent category is shown by default and is controlled by the [`showRecent`](https://ej2.syncfusion.com/react/documentation/api/emoji-picker/#showrecent) property. The category appears after the first item is selected. It contains up to 16 items, with the most recently selected item first. Selecting an item that is already in the list moves it to the top.

To hide the recent category, set the [`showRecent`](https://ej2.syncfusion.com/react/documentation/api/emoji-picker/#showrecent) property to `false`.

## Keep recent emojis across page loads

The recent items are kept for each instance of the Emoji Picker. By default, they are lost when the page is reloaded. To keep them in the local storage of the browser, set the [`enablePersistence`](https://ej2.syncfusion.com/react/documentation/api/emoji-picker/#enablepersistence) property to `true`.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/emoji-picker/recent-emojis/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/emoji-picker/recent-emojis/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/emoji-picker/recent-emojis/index" %}

> The recent items are stored with the `id` of the Emoji Picker element. Set a unique and fixed `id` for each Emoji Picker that uses persistence.

## Add an item to the recent emojis

To add an item to the recent category from code, call the [`recordRecent`](https://ej2.syncfusion.com/react/documentation/api/emoji-picker/#recordrecent) method with the item. This is useful when the item is inserted by another action, such as an emoji shortcut typed in a text box.
