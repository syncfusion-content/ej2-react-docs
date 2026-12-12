---
layout: post
title: Globalization in React Emoji Picker | Syncfusion
description: Learn how to localize the texts of the Syncfusion React Emoji Picker and render it in a right-to-left layout.
platform: ej2-react
control: Emoji Picker
documentation: ug
domainurl: ##DomainURL##
---

# Globalization in React Emoji Picker

## Localization

The texts of the Emoji Picker can be translated to any culture. Load the translated texts for the `emojipicker` module with the `L10n.load` method, and set the [`locale`](https://ej2.syncfusion.com/react/documentation/api/emoji-picker/#locale) property to the culture.

The following table lists the texts of the Emoji Picker and their default values in English.

| Locale key | Default text |
|---|---|
| `emojiPicker` | Emoji Picker |
| `searchEmoji` | Search emoji |
| `noResultsFound` | No results found |
| `recentlyUsed` | Recently Used |
| `searchResults` | Search results |
| `resultsFound` | {0} results found |
| `emojiCategories` | Emoji categories |
| `escToClose` | Esc to close |
| `other` | Other |

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/emoji-picker/localization/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/emoji-picker/localization/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/emoji-picker/localization/index" %}

> The names of the built-in categories and emojis are not localized. To show them in another language, provide your own items with translated `name`, `keywords`, and `groupBy` values.

## Right-to-left

To render the Emoji Picker from right to left, set the [`enableRtl`](https://ej2.syncfusion.com/react/documentation/api/emoji-picker/#enablertl) property to `true`. The <kbd>Left Arrow</kbd> and <kbd>Right Arrow</kbd> keys are also reversed in the palette.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/emoji-picker/rtl/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/emoji-picker/rtl/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/emoji-picker/rtl/index" %}
