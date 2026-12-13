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

## Possible improvements

- Edit/update a product (the backend has no update endpoint yet)
- Search, sorting and pagination for larger product lists
- Component tests with Vitest and React Testing Library
