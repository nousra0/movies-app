const TMDB_BASE = "https://api.themoviedb.org/3";
const IMAGE_BASE = "https://image.tmdb.org/t/p";

/** TMDB only allows page 1–500 for paginated endpoints; requesting higher returns 400 */
const TMDB_MAX_PAGE = 500;

function getApiKey(): string {
  const key = process.env.NEXT_PUBLIC_TMDB_API_KEY;
  if (!key) throw new Error("NEXT_PUBLIC_TMDB_API_KEY is not set");
  return key;
}

function clampPage(page: number): number {
  return Math.min(Math.max(1, page), TMDB_MAX_PAGE);
}

async function fetchTmdb<T>(path: string, params?: Record<string, string>): Promise<T> {
  const key = getApiKey();
  const search = new URLSearchParams({ api_key: key, ...params });
  const url = `${TMDB_BASE}${path}?${search}`;
  const res = await fetch(url, { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error(`TMDB API error: ${res.status}`);
  return res.json();
}

export function posterUrl(path: string | null, size: "w185" | "w342" | "w500" | "original" = "w500"): string {
  if (!path) return "/placeholder-poster.svg";
  return `${IMAGE_BASE}/${size}${path}`;
}

export function backdropUrl(path: string | null, size: "w300" | "w780" | "w1280" | "original" = "w1280"): string {
  if (!path) return "";
  return `${IMAGE_BASE}/${size}${path}`;
}

export const tmdb = {
  getTrendingMovies: (page = 1) =>
    fetchTmdb<import("@/types/tmdb").PaginatedResponse<import("@/types/tmdb").MovieResult>>("/trending/movie/week", { page: String(clampPage(page)) }),
  getTrendingTv: (page = 1) =>
    fetchTmdb<import("@/types/tmdb").PaginatedResponse<import("@/types/tmdb").TvResult>>("/trending/tv/week", { page: String(clampPage(page)) }),
  getPopularMovies: (page = 1) =>
    fetchTmdb<import("@/types/tmdb").PaginatedResponse<import("@/types/tmdb").MovieResult>>("/movie/popular", { page: String(clampPage(page)) }),
  getPopularTv: (page = 1) =>
    fetchTmdb<import("@/types/tmdb").PaginatedResponse<import("@/types/tmdb").TvResult>>("/tv/popular", { page: String(clampPage(page)) }),
  getMovieDetails: (id: number) =>
    fetchTmdb<import("@/types/tmdb").MovieDetails>(`/movie/${id}`),
  getTvDetails: (id: number) =>
    fetchTmdb<import("@/types/tmdb").TvDetails>(`/tv/${id}`),
  searchMulti: (query: string, page = 1) =>
    fetchTmdb<import("@/types/tmdb").PaginatedResponse<import("@/types/tmdb").SearchResultItem>>("/search/multi", { query, page: String(clampPage(page)) }),
};

export { TMDB_MAX_PAGE };
