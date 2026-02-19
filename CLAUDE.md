# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 16.1.6 application using React 19.2.3, TypeScript, and Tailwind CSS 4. The app includes a chat interface that integrates with the AG-UI Protocol - an open, lightweight, event-based protocol that standardizes how AI agents connect to user-facing applications, enabling real-time multimodal interactions between agentic backends and frontends.

## Development Commands

```bash
# Start development server (runs on http://localhost:3000)
npm run dev
# or
bun dev

# Build for production
npm run build

# Start production server
npm run start

# Run ESLint
npm run lint
# or
eslint
```

## Architecture

### App Structure

This uses Next.js App Router with the following layout:

- `app/layout.tsx` - Root layout with Geist fonts (sans and mono) and global CSS
- `app/page.tsx` - Home page
- `app/chat/page.tsx` - Chat interface using AG-UI client library
- `app/globals.css` - Tailwind CSS imports and theme configuration

### AG-UI Protocol Integration

The `/chat` route implements a chat interface using the AG-UI Protocol via the `@ag-ui/core` library:

- **Client**: Currently uses `AGUIClient` (note: the official AG-UI SDK uses `HttpAgent` from `@ag-ui/client`)
- **Initialization**: Client configured with `baseUrl: 'http://localhost:8000/ag-ui/agent'`
- **Lifecycle**: Client instantiated in `useEffect` on mount, disconnected on unmount
- **Message flow**: User messages sent via `client.sendMessage()`, responses streamed back from agent
- **Architecture**: AG-UI is event-driven and supports real-time streaming, tool calls, and multimodal content
- **Server requirement**: Expects an AG-UI-compatible agent server running on `localhost:8000`

**Note**: The official AG-UI TypeScript SDK recommends using `HttpAgent` from `@ag-ui/client` which provides:
- Event subscriptions (`onMessagesChanged`, `onNewMessage`, `onNewToolCall`, etc.)
- Observable-based streaming (RxJS)
- Middleware support for filtering/transforming events
- Tool integration and context passing

### Styling

- **Tailwind CSS 4** via `@tailwindcss/postcss` plugin
- Theme tokens defined in `app/globals.css` using CSS custom properties
- Dark mode via `prefers-color-scheme` media query
- Geist font family configured in layout with CSS variables

### TypeScript Configuration

- Path alias: `@/*` maps to project root
- Strict mode enabled
- Target: ES2017
- JSX mode: `react-jsx` (React 19 automatic runtime)

### ESLint Configuration

Uses `eslint.config.mjs` with:
- `eslint-config-next/core-web-vitals`
- `eslint-config-next/typescript`
- Ignores: `.next/`, `out/`, `build/`, `next-env.d.ts`

## AG-UI Protocol Resources

- **Official Docs**: https://github.com/ag-ui-protocol/ag-ui
- **Protocol**: Event-driven architecture with support for streaming, tool calls, and multimodal content
- **Message Types**: User, Assistant, Tool, System, Developer, Activity messages (from `@ag-ui/core`)
- **SDKs Available**: TypeScript, Kotlin, Golang, Dart, Java, Rust

## Key Dependencies

- `@ag-ui/core` (^0.0.45) - AG-UI Protocol types and client for chat interface
- `next` (16.1.6) - Next.js framework
- `react` (19.2.3) - React library
- `tailwindcss` (^4) - Utility-first CSS framework
