---
layout: post
title: Virtualization in React ListBox | Syncfusion
description: Render large Syncfusion React ListBox datasets efficiently with enableVirtualization, loading items while scrolling.
control: Virtualization
platform: ej2-react
documentation: ug
domainurl: ##DomainURL##
---

# Virtualization in React ListBox

Virtualization improves the performance of the React ListBox when working with large datasets. Instead of rendering all items at once, the ListBox renders only the items that are visible within the specified height and dynamically loads additional items as scrolling occurs. This approach reduces the number of DOM elements and helps maintain smooth scrolling and better responsiveness.

During initial rendering, the ListBox loads only the items required to fill the visible area. As the user scrolls, additional items are loaded on demand, while the existing list elements are reused to display new content. By recycling DOM elements internally, virtualization minimizes memory usage and improves rendering efficiency, even when the data source contains thousands of records.

Virtualization requires three settings:

1. Module injection: add `<Inject services={[VirtualScroll]} />` as a child of the `ListBoxComponent`.
2. The [`enableVirtualization`](https://ej2.syncfusion.com/react/documentation/api/list-box#enablevirtualization) property, set to `true`.
3. The [`height`](https://ej2.syncfusion.com/react/documentation/api/list-box#height) property. The height determines how many items are visible, and therefore how many items the ListBox renders at one time.

The following example demonstrates the React ListBox with virtualization enabled.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/listbox/virtual-scroll/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/listbox/virtual-scroll/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/listbox/virtual-scroll" %}
