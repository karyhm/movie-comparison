# Movie Compare App
## Overview

This application that allows users to search movies using the OMDb API, compare them side‑by‑side, and manage a persistent watchlist. The app focuses on clear data flows, hybrid backend endpoints, and a simple but effective comparison UI.

## Features

* **Movie Search** using OMDb API
* **Side‑by‑side comparison** with visual charts
* **Watchlist management** (add, rate, mark as watched)
* **Recent comparisons** (persisted by IDs and timestamps)
* Optimized data fetching with React Query

## Tech Stack

### Frontend

* React + TypeScript (Vite)
* React Query (server state management)
* Material UI (MUI)
* Recharts (comparison charts)

### Backend

* Node.js + Koa
* Prisma ORM
* MySQL
* Zod (runtime validation)

### Testing

* Jest
* Supertests
* React Testing Library

## Architecture

AI tools were used as a development aid for guidance and troubleshooting. All final code, decisions, and integration were implemented and validated manually.

### Hybrid Endpoints

The backend uses **hybrid endpoints**, combining:

* **Persisted user state** from MySQL (watchlist, comparisons)
* **External metadata** fetched from OMDb

This approach keeps user data stable while avoiding over‑persisting third‑party data.

Examples:

* `GET /api/watchlist` → DB watchlist + OMDb metadata
* `POST /api/compare` → OMDb fetch + persisted comparison record

## API Summary

### Search & Movie Information

* `GET /api/search?s=`
* `GET /api/movie/:imdbId`

### Compare 

* `POST /api/compare`
* `GET /api/comparisons/recent`

### Watchlist

* `POST /api/watchlist`
* `GET /api/watchlist`
* `GET /api/watchlist/:imdbId`
* `PATCH /api/watchlist/:imdbId`
* `DELETE /api/watchlist/:imdbId`

## Technology Choices & Justification

### Prisma (ORM)

Prisma was used to simplify database access while keeping strong type safety.
* Provides a fully typed database client, reducing common query and mapping errors
* Makes schema changes and migrations easy to reason about and reproduce
* Speeds up development compared to raw SQL, which is important in a time‑boxed challenge
* Keeps database logic explicit and readable for reviewers

### React Query
React Query is used to manage all server‑side data in the frontend.
* Clearly separates server state (API data) from local UI state
* Handles loading, error, caching, and refetching out of the box
* Makes mutations (add/update/delete watchlist items) easy to keep in sync with the UI
* Reduces boilerplate compared to manual useEffect‑based data fetching

### Chart Choice 

A **bar chart** was chosen to compare quantitative metrics such as IMDb Rating. This allows for quick visual comparison between movies and scales well if additional metrics are added in the future.

## Running Locally

### Requirements

* Node.js 18+
* Docker + Docker Compose

### Setup

```bash
# Backend
cd server
cp .env.example .env
npm install

# Start DB
docker compose up -d

# Run migrations
npx prisma migrate dev

# Start server
npm run dev

# Frontend
cd ../client
npm install
npm run dev
```

## Environment Variables

### Backend (`server/.env`)

```env
PORT=3001
DATABASE_URL=mysql://user:password@localhost:3307/moviematch
OMDB_API_KEY=your_omdb_api_key
```

The frontend relies on Vite's dev proxy and does not require environment variables.

## Testing Strategy

Due to time constraints, testing focuses on:

* Core utilities (HTTP client, data parsing)
* Key UI rendering for comparison views

End‑to‑end tests and broader component coverage would be the next step for a production‑ready application.

Run tests:

```bash
cd client
npm run test:run
```

## Trade‑offs & Future Improvements

* Cache OMDb responses to reduce external calls
* Add per‑item OMDb failure resilience
* Introduce pagination and virtualization for large lists
* Expand unit and E2E test coverage
* Add authentication for multi‑user support

## Assumptions

* OMDb API availability and rate limits are acceptable for demo purposes
* Single‑user flow (no auth) as per challenge scope
