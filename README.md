# 💰 FinTrack

A personal finance tracker built with **React 19, TypeScript and Vite**. Track
income and expenses, plan monthly budgets, set savings goals and review reports —
all stored locally in the browser, with no backend required.

[![CI](https://github.com/BogdanNakai/FinTrack/actions/workflows/ci.yml/badge.svg)](https://github.com/BogdanNakai/FinTrack/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

![FinTrack dashboard](docs/screenshots/dashboard.png)

## Features

- **Authentication** — sign up, sign in, change and reset password. Passwords are
  stored as salted SHA-256 hashes, never as plain text.
- **Dashboard** — monthly totals, month-over-month dynamics, income vs. expense
  chart and expense breakdown by category.
- **Transactions** — date and type filters, sorting, pagination, create, edit and
  delete.
- **Budgets** — monthly limits per category with spending progress, remaining
  balance and a budget vs. spending chart.
- **Goals** — savings goals with progress, deadlines, status filters and
  automatic completion detection.
- **Reports** — period and category filters, top expenses, charts and CSV export.
- **Profile** — edit profile, change password, export data as JSON, clear
  financial data and manage notification preferences.
- **Extras** — in-app notifications, empty states, a 404 page, an error boundary
  and keyboard-accessible UI.

## Tech stack

| Area | Tools |
| --- | --- |
| UI | React 19, TypeScript, Material UI, MUI X Charts, Chart.js, Tailwind CSS, SCSS |
| State | Redux Toolkit, React Redux, React Context |
| Forms | React Hook Form |
| Routing | React Router |
| Dates & data | Day.js, `localStorage` |
| Tooling | Vite, ESLint, TypeScript, GitHub Actions |

## Getting started

Requirements: **Node.js 22.12+** and npm.

```bash
npm install --prefix client
npm run dev
```

The app starts at <http://localhost:5173>. Create an account on the sign-up page —
all data is stored in your browser.

### Available scripts

Run them from the repository root:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check and build for production |
| `npm run typecheck` | Run `tsc -b` only |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build |
| `npm run build:vercel` | Build and copy static files into `deploy/` |

## Architecture

```
client/
  src/
    app/          Redux store and typed hooks
    components/   UI primitives, forms, modals, charts
    constants/    filter options, category colors, formatters
    context/      transactions, budgets, goals and modal providers
    features/     domain slices and feature components
    hooks/        reusable hooks (pagination, actions, money)
    layouts/      header, menu, notifications, copyright
    pages/        route pages
    routes/       route definitions and protected routes
    services/     auth, password hashing, localStorage, preferences
    types/        shared TypeScript types
    utils/        calculations, dates, export, ids
```

**Data flow.** Redux Toolkit owns transactions, budgets and goals; Context
providers expose filtered views and modal state. A store subscriber mirrors the
Redux state into `localStorage`, so the app works offline and survives reloads.

**Authentication.** This is a front-end demo: users and password hashes live in
`localStorage`, and hashing uses the Web Crypto API (`crypto.subtle`), which
requires HTTPS or `localhost`. It is **not** a replacement for server-side
authentication.

## Deployment

The app is a static SPA and deploys as-is to Vercel:

1. Import the repository at [vercel.com/new](https://vercel.com/new).
2. Keep the default project root — the root `vercel.json` installs the
   `client` dependencies, runs the build and serves `client/dist`.
3. Deploy.

Alternatively, set **Root Directory** to `client` and use the detected **Vite**
preset (build `npm run build`, output `dist`).

Both `vercel.json` files contain the SPA rewrite required by `BrowserRouter`,
so deep links such as `/transactions` work after a page refresh.

For a manual static export, run `npm run build:vercel` and deploy the generated
`deploy/` folder with `npx vercel deploy ./deploy --prod`.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

CI runs the same checks on every push and pull request via GitHub Actions.

## License

[MIT](LICENSE)
