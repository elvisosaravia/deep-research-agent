# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Deep Research Agent — an AI-powered web research app that searches the web and generates comprehensive reports with cited sources. Built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4.

## Commands

- `npm run dev -- -p 3001` — start dev server on port 3001
- `npm run build` — production build
- `npm run lint` — run ESLint
- `npm start` — start production server

## Architecture

**Data flow**: User query → `/api/research` POST → Exa web search (8 results) → builds prompts with source context → streams LLM response (Google Gemini 3 Flash via OpenRouter) → frontend renders sources grid + streamed markdown report.

**API layer** (`src/app/api/research/route.ts`): Single POST endpoint. Uses Vercel AI SDK `streamText()` for streaming. Sources are passed to the client via a URL-encoded JSON `X-Sources` response header.

**Client components** (`src/components/`):
- `research-interface.tsx` — main orchestrator, manages state (idle/searching/streaming/complete/error), uses `useCompletion` from `@ai-sdk/react` with a custom fetch wrapper to intercept response headers
- `research-form.tsx` — query input
- `sources-list.tsx` / `source-card.tsx` — source results display
- `research-report.tsx` — streamed markdown rendering via `react-markdown`

**Library modules** (`src/lib/`):
- `exa.ts` — Exa search client singleton with `searchWeb()` helper
- `openrouter.ts` — OpenRouter provider initialization
- `prompts.ts` — system and user prompt builders that inject source context
- `utils.ts` — `cn()` utility (clsx + tailwind-merge)

**UI components** (`src/components/ui/`): shadcn/ui (New York style) with Radix UI primitives and class-variance-authority for variants.

## Key Conventions

- Path alias: `@/*` maps to `./src/*`
- All interactive components use `"use client"` directive
- shadcn/ui config in `components.json` — add new components with `npx shadcn@latest add <component>`
- Tailwind v4 with `@tailwindcss/postcss` plugin and `@tailwindcss/typography`
- CSS theme uses OKLCh color variables with light/dark mode support in `globals.css`
- ESLint 9 flat config extending `next/core-web-vitals` and `next/typescript`

## Environment Variables

Requires `.env.local` with:
- `OPENROUTER_API_KEY` — OpenRouter API key for LLM access
- `EXA_API_KEY` — Exa API key for web search
