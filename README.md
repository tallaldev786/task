# Character Management Application

Full-stack **Character Management** demo: **NestJS** GraphQL API with **Prisma** (SQLite) and a **Next.js 14** (App Router) frontend using **GraphQL Code Generator**, **TanStack React Query v5**, **nuqs** (URL state), and **Tailwind CSS**.

## Prerequisites

- **Node.js** 18 or newer (LTS recommended)
- **npm** or **pnpm**

## Repository layout

- `backend/` — NestJS + GraphQL (Apollo) + Prisma + SQLite
- `frontend/` — Next.js 14 + React Query + GraphQL Codegen + nuqs

## Setup and run

### Backend

From the repository root:

```bash
cd backend
npm install
npx prisma generate
npx prisma migrate dev
npm run prisma:seed
npm run start:dev
```

- GraphQL HTTP endpoint: `http://localhost:3001/graphql`
- GraphQL Playground is enabled at the same URL (POST for queries; Playground UI in development)

Ensure `backend/.env` exists (copy from `backend/.env.example`):

```env
DATABASE_URL="file:./prisma/dev.db"
```

### Frontend

In a **second** terminal:

```bash
cd frontend
npm install
npm run codegen
npm run dev
```

- App: `http://localhost:3000`

Copy `frontend/.env.example` to `frontend/.env.local` if you need to change the API URL:

```env
NEXT_PUBLIC_GRAPHQL_URL=http://localhost:3001/graphql
```

**Codegen:** `npm run codegen` introspects `http://localhost:3001/graphql`, so the backend must be running first (or point `CODEGEN_SCHEMA_URL` in the environment to a schema file). Typed hooks are written to `frontend/src/graphql/generated/index.ts` (this repo includes a generated copy so the app runs before you run codegen).

**Watch mode for codegen:**

```bash
npm run codegen:watch
```

## Features

- **GraphQL API** with a `characters` query and optional `CharacterFilterInput` (`status`, `gender`, case-insensitive-style search on **name** and **description** server-side via Prisma).
- **SQLite** database with Prisma migrations and a **seed** script (24 diverse characters across all status/gender combinations).
- **Next.js** UI with responsive grid, loading skeletons, error and empty states.
- **URL-synced filters** via **nuqs** (`status`, `gender`, `search`); search input is **debounced (300ms)** before updating the URL and refetching.
- **React Query** for fetching, caching, and loading/error handling; transport via **graphql-request** and types from **GraphQL Code Generator** (`useGetCharactersQuery`).
- **Tailwind CSS** for layout and styling (cards, badges, filters).

## Scripts reference

| Location   | Command              | Purpose                                      |
| ---------- | -------------------- | -------------------------------------------- |
| `backend`  | `npm run start:dev`  | NestJS watch mode on port **3001**           |
| `backend`  | `npm run prisma:seed`| Run `prisma/seed.ts`                         |
| `frontend` | `npm run dev`        | Next.js dev server on port **3000**          |
| `frontend` | `npm run codegen`    | Generate `src/graphql/generated/index.ts`      |
| `frontend` | `npm run codegen:watch` | Regenerate on schema/document changes     |

## Tech notes

- **CORS** is enabled for `http://localhost:3000` on the API.
- **Prisma client** is provided as a **singleton** via `PrismaService` in the NestJS DI container.
- **No client-side-only filtering**: list results always reflect server-side `where` clauses.

## License

This project is provided as sample assessment code.
