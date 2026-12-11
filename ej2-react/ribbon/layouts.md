---
layout: post
title: Layouts in React Ribbon | Syncfusion
description: Learn how to customize the React Ribbon layout using the activeLayout property, with support for Classic, Simplified, and other layout modes.
control: Ribbon
platform: ej2-react
documentation: ug
domainurl: ##DomainURL##
---

# Layouts in React Ribbon

The Ribbon layout can be customized using the [activeLayout](https://ej2.syncfusion.com/react/documentation/api/ribbon#activelayout) property. The Ribbon component supports the following layouts:

## Classic layout

In the Classic layout, the Ribbon component organizes items and groups in a traditional multi-row format. This is the default layout and can be explicitly set by assigning [activeLayout](https://ej2.syncfusion.com/react/documentation/api/ribbon#activelayout) to the [Classic](https://ej2.syncfusion.com/react/documentation/api/ribbon/ribbonLayout) property.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ribbon/Classic/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ribbon/Classic/app/index.tsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.css" %}
{% include code-snippet/ribbon/Classic/index.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ribbon/Classic" %}

### Defining item size

The [allowedSizes](https://ej2.syncfusion.com/react/documentation/api/ribbon/ribbonItemModel#allowedsizes) property sets the permitted sizes for a ribbon item. Ribbon items can be displayed in three sizes: Large (large icon with text), Medium (small icon with text), and Small (small icon only). During resizing, item sizes automatically adjust based on the available tab content width, transitioning from Large to Medium and then to Small.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ribbon/ItemSize/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ribbon/ItemSize/app/index.tsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.css" %}
{% include code-snippet/ribbon/ItemSize/index.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ribbon/ItemSize" %}

### Defining item orientation

The group's [orientation](https://ej2.syncfusion.com/react/documentation/api/ribbon/ribbonGroup#orientation) property manages how items are aligned, either in a `Row` or `Column`. By default, the orientation is `Column`, which arranges items vertically.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ribbon/Orientation/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ribbon/Orientation/app/index.tsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.css" %}
{% include code-snippet/ribbon/Orientation/index.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ribbon/Orientation" %}

>  When the orientation is set to `Row` a group may have a maximum of three collections each of which may contain any number of items. When the orientation is set to `Column` a group may have any number of collections, each of which may contain one large-sized item or three medium/small-sized items. If two large-sized items are specified, it automatically converts into two medium/small-sized items.

### Defining a group header

The [header](https://ej2.syncfusion.com/react/documentation/api/ribbon/ribbonGroup#header) property sets the title for each group.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ribbon/HeaderText/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ribbon/HeaderText/app/index.tsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.css" %}
{% include code-snippet/ribbon/HeaderText/index.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ribbon/HeaderText" %}

### Defining a group icon

The [groupIconCss](https://ej2.syncfusion.com/react/documentation/api/ribbon/ribbonGroup#groupiconcss) property customizes the icon for the group's overflow button. When the ribbon's width is reduced, groups collapse into this button, which reveals a popup menu with the group's items when clicked.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ribbon/GroupIconCss/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ribbon/GroupIconCss/app/index.tsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.css" %}
{% include code-snippet/ribbon/GroupIconCss/index.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ribbon/GroupIconCss" %}

### Enabling the group launcher icon

The [showLauncherIcon](https://ej2.syncfusion.com/react/documentation/api/ribbon/ribbonGroup#showlaunchericon) property enables or disables the launcher icon for a group. This property is `false` by default.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ribbon/LauncherIcon/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ribbon/LauncherIcon/app/index.tsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.css" %}
{% include code-snippet/ribbon/LauncherIcon/index.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ribbon/LauncherIcon" %}

#### Customize the launcher icon

The [launcherIconCss](https://ej2.syncfusion.com/react/documentation/api/ribbon/ribbonModel#launchericoncss) property customizes the group's launcher icon with a custom CSS class.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ribbon/CustomLauncherIcon/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ribbon/CustomLauncherIcon/app/index.tsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.css" %}
{% include code-snippet/ribbon/CustomLauncherIcon/index.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ribbon/CustomLauncherIcon" %}

### Defining the group collapsible state

The [isCollapsible](https://ej2.syncfusion.com/react/documentation/api/ribbon/ribbonGroup#iscollapsible) property determines whether a group collapses during resizing. By default, this property is `true`. Set it to `false` to prevent the group from collapsing.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ribbon/CollapsibleState/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ribbon/CollapsibleState/app/index.tsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.css" %}
{% include code-snippet/ribbon/CollapsibleState/index.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ribbon/CollapsibleState" %}

### Defining priority for group collapsing and expanding

The [priority](https://ej2.syncfusion.com/react/documentation/api/ribbon/ribbonGroup#priority) property sets the order in which groups collapse or expand on resize. When collapsing, groups with higher priority values are processed first. When expanding, groups with lower priority values are processed first.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ribbon/Priority/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ribbon/Priority/app/index.tsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.css" %}
{% include code-snippet/ribbon/Priority/index.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ribbon/Priority" %}

## Simplified layout

In the Simplified layout, the Ribbon organizes items and groups into a single row, creating a more compact interface. This layout is enabled by setting the [activeLayout](https://ej2.syncfusion.com/react/documentation/api/ribbon#activelayout) property to [Simplified](https://ej2.syncfusion.com/react/documentation/api/ribbon/ribbonLayout).

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ribbon/Simplified/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ribbon/Simplified/app/index.tsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.css" %}
{% include code-snippet/ribbon/Simplified/index.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ribbon/Simplified" %}

### Enabling group overflow popup

The [enableGroupOverflow](https://ej2.syncfusion.com/react/documentation/api/ribbon/ribbonGroup#enablegroupoverflow) property creates a dedicated popup menu for a group's overflow items during resizing. If this is `false`, overflow items are moved to a common overflow popup at the right end of the tab content area.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ribbon/GroupOverflow/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ribbon/GroupOverflow/app/index.tsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.css" %}
{% include code-snippet/ribbon/GroupOverflow/index.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ribbon/GroupOverflow" %}

### Defining overflow priority for items

The [overflowPriority](https://ej2.syncfusion.com/react/documentation/api/ribbon/ribbonItem#overflowpriority) property determines the order in which eligible Ribbon items move from the line into overflow as the available width decreases. It applies only in the Simplified layout when at least one group in the tab has `enableGroupOverflow` enabled. In this case, group-level `priority` does not determine item overflow order. If no group enables group overflow, `overflowPriority` is ignored and group-level `priority` determines the order in which groups move into overflow in the Simplified layout.

Only items whose `displayOptions` is set to `Auto` or `Simplified | Overflow` can move into overflow. Items from groups with `enableGroupOverflow` move to that group's popup; items from other groups move to the tab's common overflow popup. See [Enabling group overflow popup](#enabling-group-overflow-popup) for details.

The [RibbonOverflowPriority](https://ej2.syncfusion.com/react/documentation/api/ribbon/ribbonOverflowPriority) enum defines five priority levels. Higher numeric values leave the Ribbon line first:

| Priority | Numeric value | Overflow behavior |
| --- | --- | --- |
| `OverflowFirst` | `5` (default) | Moves into overflow first when space is limited. |
| `Low` | `4` | Moves into overflow after all `OverflowFirst` items. |
| `Medium` | `3` | Moves into overflow after all `Low` priority items. |
| `High` | `2` | Moves into overflow after all `Medium` priority items. |
| `Critical` | `1` | Stays on the Ribbon line as long as any non-critical item remains. |

For items with the same priority value, the rightmost item moves into overflow first.

If an invalid value (a non-integer or a number outside `1` to `5`) is assigned to `overflowPriority`, it is treated as `RibbonOverflowPriority.OverflowFirst`.

Set `overflowPriority` on a Ribbon item inside a group's `collections`. In React, pass the enum value as the `overflowPriority` prop of the `RibbonItemDirective`:

```jsx
<RibbonItemDirective type="Button" overflowPriority={RibbonOverflowPriority.Critical} buttonSettings={{ iconCss: "e-icons e-undo", content: "Undo" }}>
</RibbonItemDirective>
```

The `overflowPriority` property is defined on `RibbonItemModel` and applies to every Ribbon item type.

The following example configures a Simplified Ribbon with `enableGroupOverflow` enabled on its groups and assigns different `RibbonOverflowPriority` values (`Critical`, `High`, `Medium`, `Low`, and `OverflowFirst`) to items. As the Ribbon width decreases, `OverflowFirst` items move into overflow first, followed by `Low`, `Medium`, `High`, and finally `Critical` items.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ribbon/OverflowPriority/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ribbon/OverflowPriority/app/index.tsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.css" %}
{% include code-snippet/ribbon/OverflowPriority/index.css %}
{% endhighlight %}
{% endtabs %}

#### How items move as the Ribbon narrows and widens

As the Ribbon narrows, eligible items move into overflow in the order shown in the **Priority levels** table. `Critical` items remain on the line until all non-critical items have moved into overflow.

After all non-critical items have moved to overflow and the Ribbon continues to shrink, it switches to the common overflow popup. The items in the group overflow popups move to the tab's common overflow popup, and `Critical` items begin moving into it.

When the Ribbon widens after switching to the common overflow popup, `Critical` items return first. When the Ribbon reaches the width at which it switched, the group overflow popups are rebuilt before the remaining items return. The remaining items are then restored in reverse priority order: `High`, `Medium`, `Low`, and `OverflowFirst`. Items return only when there is enough space; among items with the same priority value, the leftmost returns first.

#### Groups that do not set overflow priority

When no item in a group has a non-default `overflowPriority` (all items are `OverflowFirst`), the group is treated as a default priority group. If `enableGroupOverflow` is enabled and no item from the group remains on the line, the group overflow button is removed. The last item and the items already in the group overflow popup move into the tab's common overflow popup.

#### Overflow priority and group priority

The `overflowPriority` property and the Ribbon Group `priority` property control different behaviors:

- [RibbonItem.overflowPriority](https://ej2.syncfusion.com/react/documentation/api/ribbon/ribbonItem#overflowpriority) is an item-level property that controls item overflow order in the Simplified layout when at least one group in the tab has group overflow enabled.
- [RibbonGroup.priority](https://ej2.syncfusion.com/react/documentation/api/ribbon/ribbonGroup#priority) is a group-level property that controls group collapse and expand order in the Classic layout and group overflow order in the Simplified layout when no group in the tab enables group overflow. `overflowPriority` takes over only when at least one group in the tab enables group overflow.

## Minimized State

The Ribbon can be minimized to hide its contents and display only the tab headers. To toggle this state, double-click a tab header or click the collapse/expand icon. When minimized, clicking a tab header temporarily expands the content.

The [isMinimized](https://ej2.syncfusion.com/react/documentation/api/ribbon#isminimized) property programmatically sets the Ribbon's minimized state. The `minimized` event is triggered when this state changes.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ribbon/Minimized/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ribbon/Minimized/app/index.tsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.css" %}
{% include code-snippet/ribbon/Minimized/index.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ribbon/Minimized" %}

## Showing or hiding the layout switcher

The [hideLayoutSwitcher](https://ej2.syncfusion.com/react/documentation/api/ribbon#hidelayoutswitcher) property shows or hides the layout switcher button. By default, this property is `false`, and the button is visible.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/ribbon/HideLayoutSwitcher/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/ribbon/HideLayoutSwitcher/app/index.tsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.css" %}
{% include code-snippet/ribbon/HideLayoutSwitcher/index.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ribbon/HideLayoutSwitcher" %}
