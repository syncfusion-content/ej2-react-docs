---
layout: post
title: Turn tools on or off in React WebMCP | Syncfusion
description: Choose which WebMCP tools Syncfusion React components expose to AI assistants, make a component read-only, or disable every assistant on the page.
platform: ej2-react
control: WebMCP
documentation: ug
domainurl: ##DomainURL##
---

# Turn tools on or off in React WebMCP

Each component exposes a default set of tools that its users' roles allow. You can expose fewer tools, turn on tools that are disabled by default, make a component read-only, or disable every AI assistant on the page.

**Disabled by default** means a tool is not exposed until you list it. Each component page lists its off-by-default tools.

## When to use it

* Your app needs only a few of a component's tools.
* You need a tool that is disabled by default, such as Diagram `clearDiagram`.
* A page should only show data, never change it.
* Users need a switch to disable the AI assistant.

## Step 1: Expose only selected tools

List the tools to expose in `enabledTools`.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/webmcp/tools-cs1/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/webmcp/tools-cs1/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/webmcp/tools-cs1" %}

> The preview shows the component. An AI agent can use its tools only in a browser with WebMCP turned on; see [Getting started](./getting-started).

The AI assistant now sees only these four tools.

> `enabledTools` replaces the default set. The component exposes exactly the tools you list, so to turn on a tool that is disabled by default, list it together with every other tool the component should expose.

## Step 2: Remove single tools

To keep the default set but remove a few tools, list them in `disabledTools`.

{% tabs %}
{% highlight ts tabtitle="index.tsx" %}
useWebMcp(grid, {
    // ...other options
    disabledTools: ['print', 'copy']
});
{% endhighlight %}
{% endtabs %}

## Step 3: Make a component read-only

`readOnly: true` exposes only tools that read. Every change is refused, whatever the user's roles.

{% tabs %}
{% highlight ts tabtitle="index.tsx" %}
useWebMcp(grid, {
    // ...other options
    readOnly: true
});
{% endhighlight %}
{% endtabs %}

## Step 4: Disable all AI assistants on the page

`WebMcp.disable()` stops every tool of every component, including components registered later. `WebMcp.enable()` resumes them. To disable only one way of connecting, pass it, such as `WebMcp.disable({ transport: 'mcp' })`.

{% tabs %}
{% highlight ts tabtitle="index.tsx" %}
<ButtonComponent onClick={() => WebMcp.disable()}>Pause AI assistant</ButtonComponent>
<ButtonComponent onClick={() => WebMcp.enable()}>Resume AI assistant</ButtonComponent>
{% endhighlight %}
{% endtabs %}

## Step 5: Remove a component

`useWebMcp` keeps the component registered while the React component that calls it is mounted. When that component unmounts, its tools are removed. To remove the tools while the component stays on the page, render `EjsWebMcp` conditionally instead of the hook.

{% tabs %}
{% highlight ts tabtitle="index.tsx" %}
<GridComponent ref={grid} dataSource={orders} />
{aiEnabled && <EjsWebMcp target={grid} options={ { name: 'orders' /* ...other options */ } } />}
{% endhighlight %}
{% endtabs %}

> No tools are exposed when no injected WebMCP module fits the component.

## Options

| Option | Type | Default | What it does |
|---|---|---|---|
| `enabledTools` | String array | The component's default set | The exact tools to expose. Replaces the default set. |
| `disabledTools` | String array | None | Tools to remove from the set. |
| `readOnly` | Boolean | `false` | Exposes only tools that read. |

## Best practices

* Expose only the tools your users need on each page.
* Add a visible switch that calls `WebMcp.disable()`, so users can disable the AI assistant.

## Troubleshooting

**A tool you turned on does not appear:** The user's role may lack its permission, or it may need `onApprove`. See [Roles and permissions](./roles-and-permissions) and [Approvals](./approvals).

**All other tools disappeared after adding one:** `enabledTools` replaces the default set. List every tool the component should expose.

## See also

* [Roles and permissions](./roles-and-permissions)
* [Supported components](./all-controls)
