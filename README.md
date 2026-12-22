# Cedar Rise Initiative — frontend

The website and admin dashboard for the Cedar Rise Initiative ([cedarriseinitiative.org](https://cedarriseinitiative.org)).

- **Public site:** programme pages (ASH, ASH Online, TACOTS, outreaches, capacity building), blog, donations, and volunteer and partner sign-up forms.
- **Admin dashboard:** form submissions, tracker forms and data, student records, donations, receipts, blog and general uploads, and users.

The API lives in the separate [backend](https://github.com/cedarrise-organization/backend) repo.

## Stack

- Next.js 16 (App Router) with React 19 and TypeScript
- Tailwind CSS 4 with shadcn/Radix and Ark UI components
- TanStack Query for server state, Zustand for client state
- React Hook Form with Zod for forms
- `@zayne-labs/callapi` for requests to the backend

## Getting started

You need Node.js 24 (see `.nvmrc`) and pnpm 12.25.1.

1. Install dependencies:

   ```sh
   pnpm install
   ```

2. Copy `.env.example` to `.env.local` and set the values (see [Environment variables](#environment-variables)).

3. Start the backend. It runs on `http://localhost:3000` by default.

4. Start the dev server:

   ```sh
   pnpm dev
   ```

   The site runs on [http://localhost:3002](http://localhost:3002). The backend only accepts requests from this port in development, so don't change it.

## Environment variables

| Variable                   | Required | What it is                                                                |
| -------------------------- | -------- | ------------------------------------------------------------------------- |
| `NEXT_PUBLIC_BACKEND_HOST` | Yes      | Base URL of the backend, without `/api/v1`. E.g. `http://localhost:3000`. |

- The app fails to start if `NEXT_PUBLIC_BACKEND_HOST` is missing.
- `NEXT_PUBLIC_` variables are built into the bundle. After changing one, restart `pnpm dev` locally, or redeploy on Vercel.
- To move the backend to another host, change `NEXT_PUBLIC_BACKEND_HOST` in Vercel and redeploy. No code change is needed.

## Scripts

| Script                      | What it does                                  |
| --------------------------- | --------------------------------------------- |
| `pnpm dev`                  | Starts the dev server on port 3002.           |
| `pnpm build`                | Builds for production.                        |
| `pnpm start`                | Serves the production build.                  |
| `pnpm lint:eslint`          | Runs ESLint. Any warning fails it.            |
| `pnpm lint:type-check`      | Type-checks the project with `tsc`.           |
| `pnpm lint:format`          | Formats everything with Prettier.             |
| `pnpm lint:knip`            | Finds unused files, exports and dependencies. |
| `pnpm lint:knip:production` | Same as above, for production code only.      |

## Project structure

```text
app/
  (home)/          Public site pages
  (protected)/     Admin dashboard, behind sign-in
  auth/            Admin sign-in
  get-form-link/   Send programme and partner form links by email
components/
  ui/              Shared UI primitives (shadcn-style)
  common/          Shared site components
  animated/        Animated components
  icons/           Icon components
lib/
  api/             Backend client (callBackendApi), API schema and plugins
  config/          Site config: contact details, links
  react-query/     Query client, query and mutation options
  zustand/         Client stores
  hooks/, utils/   Shared hooks and helpers
```

Folders starting with `-` (e.g. `-components`) hold components for that route only. They are not routes themselves.

All requests to the backend go through `callBackendApi` in `lib/api/callBackendApi`. It sets the base URL, and its plugins show toasts and redirect to sign-in on auth errors.

## Code quality

- **Pre-commit:** Husky runs lint-staged, which runs the type check, ESLint and knip on staged files.
- **CI:** the _Lint and Type_ workflow runs the same checks on every pull request and on pushes to `main` and `dev`.
- **Formatting:** autofix.ci runs Prettier on pull requests and commits any fixes.

## Deployment

The site is deployed on Vercel. Set `NEXT_PUBLIC_BACKEND_HOST` for both Production and Preview environments.
