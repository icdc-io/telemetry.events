# 📊 Events — Remote Application (Telemetry)

The **Events** microfrontend is part of the **Telemetry** service.  
It is built with [React](https://react.dev/) and [Rsbuild](https://modernjs.dev/rsbuild) using [Module Federation](https://module-federation.io/).

This module integrates into the **Chrome Host application** and provides UI and functionality for viewing, filtering, and managing telemetry events and resource logs.

---

## 🚀 Overview

The **Events App** provides user-facing functionality for viewing and managing telemetry events and resource logs.  
It consumes shared components, hooks, and utilities exposed by the **Chrome Host Application**.

### 🔧 Features
- 📋 **Events List** — view and browse telemetry events and resource logs in a paginated table
- 🔍 **Search & Filtering** — search events by keyword and filter by date range (from/to)
- 📊 **Sorting** — sort events by various columns in ascending or descending order
- ✅ **Event Selection** — select individual events or select all events on the current page
- 📥 **Export Events** — export selected events or all events to JSON format
- 📄 **Event Details** — view comprehensive event information and details
- 🔗 **Resource Links** — access linked cloud resources directly from events
- 📋 **Copy Resource IDs** — quickly copy resource IDs to clipboard
- 🔗 **Shared UI and logic** imported from the Host app
- 🧩 **Microfrontend integration** using Module Federation

---

## 🧱 Tech Stack

| Category | Technology |
|-----------|-------------|
| Framework | [React 18+](https://react.dev/) |
| Bundler | [Rsbuild](https://modernjs.dev/rsbuild) |
| Microfrontends | [Module Federation](https://module-federation.io/) |
| UI Library | [shadcn/ui](https://ui.shadcn.com/) *(imported from Host)* |
| Forms | [react-hook-form](https://react-hook-form.com/) *(via Host hooks)* |
| Validation | [Zod](https://zod.dev/) *(via Host hooks)* |
| Data Fetching | [TanStack Query](https://tanstack.com/query/latest) *(via Host hooks)* |
| Global State | [Redux](https://redux.js.org/) *(via Host store)* |

---

## ⚠️ Important Note

> **This remote application cannot run independently.**  
> It must always be loaded and executed within the **Chrome Host application** context.  
> The Host provides authentication, global routing, shared UI components, and state management — all of which are required for Events to function properly.

---

## ⚙️ Installation & Local Development

### 1. Clone the repository

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables

Before starting the app, you need to create a local environment file.
Copy the example file:

```bash
cp .env.example .env.local
```
Open .env.local and provide valid values for all keys (API endpoints, etc.).

### 4. Start the development server
```bash
npm run dev
```

The app will be available at:
http://localhost:8046
