# Product Frontend

A small React + Vite single-page app for adding, listing and deleting products through the [product-backend](https://github.com/NAVEEN04MKUMAR/product-backend) REST API (MongoDB).

## Overview

This project is the product-management client of a two-frontend, one-backend system:

| Repository | Role |
| --- | --- |
| [product-backend](https://github.com/NAVEEN04MKUMAR/product-backend) | Express API: insurance quotes on MySQL, product CRUD on MongoDB |
| **product-frontend** (this repo) | Product CRUD screen |
| [insurance-frontend](https://github.com/NAVEEN04MKUMAR/insurance-frontend) | Insurance quote forms (common, building, package) |

It demonstrates calling a REST API from React with a shared axios instance, handling loading and error states, and keeping the UI in sync with the server's responses.

## Quick start (clone and run)

**Prerequisites:** [Node.js](https://nodejs.org/) 18 or newer (Vite 5 needs 18+; tested with Node 24 / npm 11), and [product-backend](https://github.com/NAVEEN04MKUMAR/product-backend) running with a MongoDB database - **required** for products (a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster works). This app does not use MySQL; that is only for [insurance-frontend](https://github.com/NAVEEN04MKUMAR/insurance-frontend).

**1. Start the backend first** (terminal 1) - see its [Quick start](https://github.com/NAVEEN04MKUMAR/product-backend#quick-start-clone-and-run). For this app only `MONGODB_URI` needs to be set in its `.env`:

```bash
git clone https://github.com/NAVEEN04MKUMAR/product-backend.git
cd product-backend
npm install
cp .env.example .env          # set MONGODB_URI
npm start                     # API listening on http://localhost:3001/api
```

**2. Start this app** (terminal 2):

```bash
git clone https://github.com/NAVEEN04MKUMAR/product-frontend.git
cd product-frontend
cp .env.example .env          # macOS / Linux / Git Bash
```

```powershell
Copy-Item .env.example .env   # Windows PowerShell
```

`.env` contains `VITE_API_URL=http://localhost:3001/api` (the backend URL including `/api`); that is also the default, so only change it if the API runs elsewhere.

```bash
npm install
npm run dev                   # VITE ... ready, Local: http://localhost:5173/
```

**3. Open** `http://localhost:5173/products`. The page calls `GET /api/getproduct`, `POST /api/postproduct` and `DELETE /api/deleteproduct/:id` on the backend. With MongoDB connected you see the product table ("No products yet." at first) and can add a product such as `P-001`.

**Troubleshooting**

- Red message `Product database (MongoDB) is not connected. Check MONGODB_URI.` - the backend is running but has no MongoDB connection; set `MONGODB_URI` in the backend's `.env` and restart it.
- `Cannot reach the API. Is product-backend running?` - start the backend, or fix `VITE_API_URL` and restart `npm run dev`.
- CORS error in the browser console - the backend's `CLIENT_ORIGIN` must include `http://localhost:5173` (it does by default). If Vite moved to another port because 5173 was busy, add that origin.
- `A product with id "P-001" already exists.` - product IDs are unique; pick another ID.

For full details see [Getting started](#getting-started).

## Features

- Add a product (ID, name, code, category, manufacturer, manufacturing date) with required-field validation
- List all products in a table
- Delete a product, with a per-row "Deleting..." state
- Shows the API's success and error messages (for example a duplicate product ID or the database being unavailable)

## Tech stack

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-6-CA4245?logo=reactrouter&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-1-5A29E4?logo=axios&logoColor=white)

React 18, React Router 6, Axios, Vite 5, ESLint 9.

## Project structure

```
src/
├── api.js                      # axios instance (VITE_API_URL) + error message helper
├── App.jsx                     # layout, navigation and routes
├── index.css                   # app styles
├── main.jsx                    # React entry point
└── products/
    └── ProductManager.jsx      # add / list / delete products
```

## API used

All responses use the backend's `{ success, data | message }` shape.

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/getproduct` | List products |
| POST | `/api/postproduct` | Add a product |
| DELETE | `/api/deleteproduct/:id` | Delete a product by ID |

See the [product-backend README](https://github.com/NAVEEN04MKUMAR/product-backend#api-reference) for details.

## Getting started

### Prerequisites

- Node.js 18+
- A running [product-backend](https://github.com/NAVEEN04MKUMAR/product-backend) with `MONGODB_URI` configured, and this app's origin (default `http://localhost:5173`) in its `CLIENT_ORIGIN`

### Install and run

```bash
npm install
cp .env.example .env    # then edit if your API runs elsewhere
npm run dev             # http://localhost:5173/products
```

### Environment variables

| Name | Description | Example |
| --- | --- | --- |
| `VITE_API_URL` | Base URL of product-backend, including `/api` | `http://localhost:3001/api` |

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## What I learned

- Structuring a React feature around a single API client instead of hard-coded URLs
- Managing form state, loading flags and error messages with `useState` / `useEffect`
- Using the server's response (not local form state) as the source of truth after a create
- Configuring a Vite app per environment with `import.meta.env`

## Optimization ideas

**Performance**
- Create and delete already update the list locally without refetching. Once the backend supports `limit` / `page`, fetch the list page by page instead of loading every product on mount.
- For larger lists, render only the visible rows (for example `react-window`) and memoise the table row component with `React.memo`, so typing in the form does not re-render every row.
- React Router is a dependency but the app has a single page; dropping it (or lazy-loading future routes) would shrink the bundle.

**UX and accessibility**
- Per-field validation messages next to each input, not only the browser's `required` tooltip, and a confirmation before deleting a product.
- Errors already use `role="alert"`; give the success notice `role="status"` too, so screen readers announce it.

**Code quality**
- Move the request logic out of `ProductManager.jsx` into a `useProducts` hook, and test it with Vitest + React Testing Library and a mocked axios.
- Prettier next to the existing ESLint config.

**DevOps**
- A GitHub Actions workflow running `npm ci`, `npm run lint` and `npm run build`; deploy to Vercel or Netlify with `VITE_API_URL` pointing at the hosted backend.

## Possible improvements

- Edit/update a product (the backend has no update endpoint yet)
- Search, sorting and pagination for larger product lists
- Component tests with Vitest and React Testing Library
