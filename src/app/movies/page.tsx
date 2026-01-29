import { tmdb, TMDB_MAX_PAGE } from "@/lib/tmdb";
import MediaCard from "@/components/MediaCard";
import Pagination from "@/components/Pagination";

interface MoviesPageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function MoviesPage({ searchParams }: MoviesPageProps) {
  const { page: pageParam } = await searchParams;
  const page = Math.min(TMDB_MAX_PAGE, Math.max(1, parseInt(pageParam ?? "1", 10) || 1));
  const data = await tmdb.getPopularMovies(page);
  const totalPages = Math.min(data.total_pages, TMDB_MAX_PAGE);

  return (
    <div className="container">
      <h1 className="page-title font-display">Popular Movies</h1>
      <div className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 row-cols-xl-6 g-4">
        {data.results.map((movie) => (
          <div key={movie.id} className="col">
            <MediaCard item={movie} type="movie" />
          </div>
        ))}
      </div>
      <Pagination current={page} total={totalPages} basePath="/movies" />
    </div>
  );
}
