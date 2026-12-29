---
layout: post
title: React getting started with Tauri | Syncfusion
description: Build cross-platform desktop and mobile applications with React, Tauri, and Syncfusion React Components using the Syncfusion CLI and Vite.
control: Tauri
platform: ej2-react
documentation: ug
domainurl: ##DomainURL##
---

# Getting Started with Syncfusion® React Components in a Tauri Project

This article provides a step-by-step guide for building cross-platform desktop and mobile applications with React, [Tauri](https://v2.tauri.app/), and Syncfusion<sup style="font-size:70%">&reg;</sup> React components.

`Tauri` lets web developers package applications as lightweight native experiences while continuing to use familiar frontend technologies. When combined with React, Vite, and Syncfusion<sup style="font-size:70%">&reg;</sup> React components, you can move from a browser-based UI to a desktop or mobile application without rewriting the component layer.

This walkthrough creates a React Vite project with the Syncfusion<sup style="font-size:70%">&reg;</sup> `Grid` component, initializes Tauri, and runs and builds the application. The same integration approach can be used with other Syncfusion<sup style="font-size:70%">&reg;</sup> React components, including Charts, Scheduler, Gantt Chart, Diagram, Rich Text Editor, PDF Viewer, and Spreadsheet.

## Prerequisites

Before you begin, install the following tools:

- [Node.js 24+](https://nodejs.org/en) (LTS recommended).
- [Syncfusion CLI](https://www.npmjs.com/package/@syncfusion/syncfusion-cli).
- [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/)

## 1. Install Syncfusion CLI

Install the Syncfusion CLI globally using npm:

{% tabs %}
{% highlight bash tabtitle="npm" %}
npm install -g @syncfusion/syncfusion-cli
{% endhighlight %}
{% endtabs %}

You can run `sf` after installation to verify the CLI and open its guided experience.

## 2. Create the React Vite Application

Create a React application directly from the command line using the Grid template:

{% tabs %}
{% highlight bash tabtitle="CMD" %}
sf new my-app --framework react --template grid
{% endhighlight %}
{% endtabs %}

This command scaffolds a Vite-based React project and configures a working Syncfusion<sup style="font-size:70%">&reg;</sup> `Grid` example. Using a template avoids repetitive package, component, and theme setup, while still leaving you with a standard React project that you can customize.

## 3. Add Tauri to the Application

Move into the generated project and install its dependencies:

{% tabs %}
{% highlight bash tabtitle="CMD" %}
cd my-app
npm install
{% endhighlight %}
{% endtabs %}

Run the React application to verify that the project is working correctly:

{% tabs %}
{% highlight bash tabtitle="CMD" %}
npm run dev
{% endhighlight %}
{% endtabs %}

Before initializing Tauri, ensure that you have installed all the required Tauri prerequisites, such as Rust and Microsoft C++ Build Tools on Windows.

Verify the installed Rust tool chain using the following commands:

{% tabs %}
{% highlight bash tabtitle="CMD" %}
rustc --version
cargo --version
{% endhighlight %}
{% endtabs %}

Next, add the Tauri CLI, then initialize the native project structure:

{% tabs %}
{% highlight bash tabtitle="CMD" %}
npm install -D @tauri-apps/cli@latest
npx tauri init
{% endhighlight %}
{% endtabs %}

During initialization, Tauri prompts you to configure the application settings. Enter values similar to the following:

{% tabs %}
{% highlight bash tabtitle="CMD" %}
PS D:\Samples\Tauri\my-app> npx tauri init
✔ What is your app name? · my-app
✔ What should the window title be? · Tauri Grid Demo
✔ Where are your web assets (HTML/CSS/JS) located, relative to the "<current dir>/src-tauri/tauri.conf.json" file that will be created? · ../dist
✔ What is the url of your dev server? · http://localhost:5173
✔ What command should Tauri run before `tauri dev` to start your frontend? (leave empty if not needed) · npm run dev
✔ What command should Tauri run before `tauri build` to build your frontend? (leave empty if not needed) · npm run build
{% endhighlight %}
{% endtabs %}

N> The default Vite development server runs on port **5173**. If your application uses the default Vite configuration, specify `http://localhost:5173` as the development server URL. Use `http://localhost:3000` only if your project has been configured to run on port 3000.

For additional Vite-specific configuration details, refer to the [Tauri Vite integration guide](https://v2.tauri.app/start/frontend/vite/).

The initialization command creates the `src-tauri` directory and configures the native application shell that hosts the Syncfusion<sup style="font-size:70%">&reg;</sup> React application. This allows existing Syncfusion<sup style="font-size:70%">&reg;</sup> React components, themes, and application logic to run inside a native desktop or mobile application with minimal modifications. In most cases, Syncfusion<sup style="font-size:70%">&reg;</sup> React components can run without component-level changes, though application code that depends on browser-specific or platform-specific APIs may require adjustment.

Learn more about [creating or manually initializing a Tauri project](https://v2.tauri.app/start/create-project/).

## 4. Use Additional Syncfusion Components

After Tauri has been initialized, you can add any Syncfusion<sup style="font-size:70%">&reg;</sup> React component to the application using the standard Syncfusion<sup style="font-size:70%">&reg;</sup> React packages. Most Syncfusion<sup style="font-size:70%">&reg;</sup> React components, including Charts, Scheduler, Gantt Chart, Diagram, Rich Text Editor, PDF Viewer, and Spreadsheet, can be used within Tauri applications without requiring Tauri-specific wrappers because Tauri hosts a standard web rendering environment. Application-specific integrations that rely on native platform capabilities may require additional configuration.

Because Tauri hosts a standard React application, the same Syncfusion<sup style="font-size:70%">&reg;</sup> APIs, themes, localization settings, and customization options continue to work across supported desktop and mobile platforms.

N> Currently, certain functionalities, such as import, export, download, print, and save, are not yet supported in the sample packages.

## 5. Run the Application

Start the application through the Tauri development command:

{% tabs %}
{% highlight bash tabtitle="CMD" %}
npm run tauri dev
{% endhighlight %}
{% endtabs %}

Tauri starts the Vite development server and opens a native application window that hosts the Syncfusion<sup style="font-size:70%">&reg;</sup> React application. The Syncfusion<sup style="font-size:70%">&reg;</sup> Grid and other components continue to function with the same APIs, theming, and interaction patterns used in standard React web applications.

![Tauri Grid Demo](./images/tauri.png)

## 6. Build the Native Application

When development is complete, create a production package with:

{% tabs %}
{% highlight bash tabtitle="CMD" %}
npm run tauri build
{% endhighlight %}
{% endtabs %}

Tauri builds the React application, including the Syncfusion<sup style="font-size:70%">&reg;</sup> components and themes, and packages the application with the native shell for distribution on the target platform. Installer formats and signing requirements differ by operating system, so review the Tauri distribution guidance before publishing the application.

See the [Tauri distribution guide](https://v2.tauri.app/distribute/).

## Access Native Platform Capabilities

Most Syncfusion<sup style="font-size:70%">&reg;</sup> React components can be used within Tauri applications without requiring Tauri-specific wrappers because Tauri hosts a standard web rendering environment.

When native capabilities such as filesystem access, notifications, deep links, clipboard integration, or operating system integrations are required, Tauri APIs can be used alongside Syncfusion<sup style="font-size:70%">&reg;</sup> React components.

This enables developers to combine rich Syncfusion<sup style="font-size:70%">&reg;</sup> UI components with native platform features while continuing to use a shared React code base.

## Supported Tauri Platforms

Tauri supports the following deployment targets for React applications. Syncfusion<sup style="font-size:70%">&reg;</sup> React components can be integrated into Tauri applications targeting these platforms. Platform-specific build, signing, notarization, and distribution requirements vary by operating system.

| Platform | Sample package |
| --- | --- |
| Windows | [Microsoft Store](https://apps.microsoft.com/detail/XP8HNKVR2XWTXP?hl=en-US&gl=US&ocid=pdpshare) |
| Linux | [SyncfusionTauriReactDemos_Linux.zip](https://ej2.syncfusion.com/tauri/linux/SyncfusionTauriReactDemos_Linux.zip) |
| Android | Android APK - link to be added |
| macOS | [SyncfusionTauriReactDemos_MacOS.zip](https://ej2.syncfusion.com/tauri/macos/SyncfusionTauriReactDemos_MacOS.zip) |
| iOS | [TestFlight](https://testflight.apple.com/join/svN4F5Bg) |

## See also

* [Getting Started with Syncfusion<sup style="font-size:70%">&reg;</sup> React Components in a Vite Project](./vite)
* [Getting Started with the Syncfusion<sup style="font-size:70%">&reg;</sup> React UI Component](./preact)
