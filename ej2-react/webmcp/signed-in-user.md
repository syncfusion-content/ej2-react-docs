---
layout: post
title: Signed-in user in React WebMCP | Syncfusion
description: Tell WebMCP who the signed-in user is, so every AI assistant call on Syncfusion React components is checked against that user.
platform: ej2-react
control: WebMCP
documentation: ug
domainurl: ##DomainURL##
---

# Signed-in user in React WebMCP

WebMCP checks every tool call against the signed-in user. Your app tells WebMCP who that user is, so an AI assistant can never claim to be someone else.

The user is described by a **context**: an object with the user's id and roles. You pass a `context` function that returns it from your app's sign-in.

## When to use it

* Always. Every page that uses WebMCP needs a signed-in user for its tools to run.
* Your app has several users, roles or customers (tenants).

## Step 1: Provide the signed-in user

Pass a `context` function in the `useWebMcp` options.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/webmcp/context-cs1/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/webmcp/context-cs1/app/index.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/webmcp/context-cs1" %}

> The preview shows the component. An AI agent can use its tools only in a browser with WebMCP turned on; see [Getting started](./getting-started).

`context` returns an object with the following properties.

| Property | Required | What it is |
|---|---|---|
| `userId` | Yes | The signed-in user's id. |
| `roles` | No | The user's roles, used by `rolePermissions`. |
| `tenantId` | No | The customer the user belongs to, for apps that serve several customers. |
| `sessionId` | No | Ties approvals to this session. |

Return `null` when no one is signed in. Tools are then refused, except read-only tools you list in `publicTools`. See [Roles and permissions](./roles-and-permissions).

> `context` must answer within 2 seconds. Read the user from memory, not from the network.

## Step 2: Update the user after sign-in

After sign-in, or when the user's roles change, call `WebMcp.setContext`. A new user, tenant or `sessionId` starts a new session, so approvals given to the previous user cannot be reused.

{% tabs %}
{% highlight ts tabtitle="index.tsx" %}
// After sign-in
WebMcp.setContext({ userId: user.id, roles: user.roles });
{% endhighlight %}
{% endtabs %}

`setContext` needs a context with a `userId`. On sign-out, return `null` from your `context` function, and call `WebMcp.disable()` or `dispose()` on the registrations to stop further calls.

## Step 3: Set the user for all components

Pass `context` and other shared options to `WebMcp.configure`. Every component registered afterwards uses them.

{% tabs %}
{% highlight ts tabtitle="index.tsx" %}
WebMcp.configure({
    context: () => ({ userId: currentUser.id, roles: currentUser.roles }),
    rolePermissions: { Reader: ['grid.data.read', 'grid.view.update'] }
});
{% endhighlight %}
{% endtabs %}

## Best practices

* Return the user from your app's sign-in, never from tool arguments.
* Call `setContext` whenever the user, tenant, session or roles change.

## Troubleshooting

**Every tool is refused:** `context` returned `null` or no `userId`, or took longer than 2 seconds.

**The user has the wrong rights after switching accounts:** Call `WebMcp.setContext` with the new user after sign-in.

## See also

* [Roles and permissions](./roles-and-permissions)
* [Approvals](./approvals)
