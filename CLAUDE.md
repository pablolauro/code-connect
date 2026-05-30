# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

Full-stack monorepo with two apps managed via PNPM workspaces:
- `apps/web` — React 19 + TypeScript + Vite frontend
- `apps/api` — NestJS 11 + TypeScript backend (port 3000)

## Commands

All root-level commands delegate to the appropriate workspace via `pnpm --filter`.

### Web (frontend)
```bash
pnpm web:dev       # Vite dev server with HMR
pnpm web:build     # TypeScript check + Vite production build
pnpm web:lint      # ESLint
pnpm web:preview   # Preview production build
```

### API (backend)
```bash
pnpm api:dev       # NestJS with watch mode
pnpm api:build     # NestJS CLI build → dist/
pnpm api:start     # Run production build (node dist/main)
pnpm api:test      # Jest unit tests
pnpm api:lint      # ESLint with auto-fix
```

### API-specific (run from apps/api/)
```bash
pnpm test:watch    # Jest in watch mode
pnpm test:cov      # Coverage report
pnpm test:e2e      # E2E tests (uses test/jest-e2e.json)
pnpm format        # Prettier format src/ and test/
```

## Architecture

### Monorepo
PNPM workspaces with hoisted `node_modules` at root. Apps are independent — no shared packages yet. Add new workspace packages under `apps/` or a new `packages/` directory.

### NestJS API
Standard NestJS modular architecture:
- `app.module.ts` — root module, registers controllers and providers
- `app.controller.ts` — HTTP routes via decorators (`@Controller`, `@Get`)
- `app.service.ts` — business logic, injected into controller via constructor DI
- `main.ts` — bootstrap; reads `process.env.PORT`, defaults to 3000

Unit tests live alongside source as `*.spec.ts`; E2E tests live in `test/`.

### React Web
Vite + React starter. Styled with **Tailwind CSS**. Components follow **Atomic Design**:

```
src/
  components/
    atoms/       # Base elements: Button, Input, Label, Icon
    molecules/   # Composed atoms: FormField, SearchBar
    organisms/   # Composed molecules: Header, Form, CardList
    templates/   # Page layouts (no data, only structure)
  pages/         # Route-level components, wire templates with data
```

Every component must have a co-located test file (`ComponentName.test.tsx`) covering its essential use case (render, key interaction, or output). No test runner is configured yet — set up Vitest + Testing Library when adding the first test.

### NestJS API — REST Principles
- **Resources as nouns:** routes are plural nouns (`/users`, `/posts/:id`), never verbs
- **HTTP verbs carry the action:** `GET` read, `POST` create, `PUT/PATCH` update, `DELETE` remove
- **Status codes are meaningful:** `200` OK, `201` Created (with `Location` header), `204` No Content, `400` Bad Request, `404` Not Found, `409` Conflict, `422` Unprocessable Entity
- **Stateless:** no session state on the server; authentication via token in each request
- **Consistent response shape:** return the resource (or array) directly; use a wrapper object only when pagination metadata is needed
- **Versioning:** prefix routes with `/v1/` from the first external-facing endpoint

## Git — Conventional Commits

All commits in both apps must follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <short description>

[optional body]
[optional footer]
```

**Types:** `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `perf`, `ci`  
**Scopes:** `web`, `api`, or a feature name (e.g., `auth`, `users`)

Examples:
```
feat(api): add POST /users endpoint
fix(web): correct button focus ring on dark background
test(web): add Atom Button render test
chore(api): update NestJS to 11.1.0
```

Breaking changes: append `!` after the type/scope and add `BREAKING CHANGE:` in the footer.

## Tooling Notes

- **API linting/formatting:** ESLint with type-checked rules + Prettier (single quotes, trailing commas). Run `pnpm format` before committing API changes.
- **Web linting:** ESLint with React Hooks and React Refresh rules. No Prettier enforced.
- **Testing:** Only the API has Jest configured (`ts-jest`, node environment). Web tests use Vitest + Testing Library (to be set up).
- **TypeScript decorators:** Enabled in the API (`experimentalDecorators`, `emitDecoratorMetadata`) — required for NestJS DI.
