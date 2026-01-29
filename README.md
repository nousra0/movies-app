# Movie & Series App

A Next.js app to browse **movies** and **TV series** using the [TMDB API](https://www.themoviedb.org/documentation/api). Built with **Next.js** (App Router) and **Bootstrap 5**.

## Features

- **Home**: Trending movies and TV series
- **Movies**: Popular movies with pagination
- **TV Series**: Popular TV shows with pagination
- **Detail pages**: Movie and TV show details (poster, overview, genres, rating, etc.)
- **Search**: Search movies and TV series from the navbar

## Setup

### 1. Get a TMDB API key (free)

1. Create a **free** account at [themoviedb.org](https://www.themoviedb.org/signup)
2. Go to [Settings → API](https://www.themoviedb.org/settings/api)
3. Request an API key (choose “Developer”) and copy your **API Key (v3 auth)** — no payment required

### 2. Configure the app

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and set your API key (server-only; never sent to the browser):

```
TMDB_API_KEY=your_api_key_here
```

### 3. Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` – Start development server
- `npm run build` – Build for production
- `npm run start` – Start production server
- `npm run lint` – Run ESLint

## Tech stack

- **Next.js 16** (App Router, React Server Components)
- **Bootstrap 5** (layout and components)
- **TypeScript**
- **TMDB API** for movie and TV data
