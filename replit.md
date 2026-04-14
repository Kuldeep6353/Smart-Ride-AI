# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## SmartRide AI

A voice-guided ride booking system for first-time and uneducated users in India.

**Artifact**: `artifacts/smartride-ai` — React + Vite, frontend-only, no backend required.

### Features
- Hindi voice guidance via Web Speech API (SpeechSynthesis) on every screen
- Onboarding with role selection: Customer / Driver
- Customer Dashboard with Leaflet.js map showing 5 nearby drivers
- Driver selection with ETA, distance, and fare display
- Cheapest time feature (mock data)
- Driver Dashboard with profit calculation formula
- Night Safety Mode (auto-activates after 10 PM)
- Guide panels with voice explanations for each UI section
- Dark theme throughout

### Dependencies added
- `leaflet` + `@types/leaflet` — interactive map for customer dashboard
