import { tmdb } from "@/lib/tmdb";
import MediaCard from "@/components/MediaCard";
import Pagination from "@/components/Pagination";

interface MoviesPageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function MoviesPage({ searchParams }: MoviesPageProps) {
  const { page: pageParam } = await searchParams;
  const page = Math.max(1, parseInt(pageParam ?? "1", 10) || 1);
  const data = await tmdb.getPopularMovies(page);

  return (
    <div className="container">
      <h1 className="h3 mb-4">Popular Movies</h1>
      <div className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 row-cols-xl-6 g-3">
        {data.results.map((movie) => (
          <div key={movie.id} className="col">
            <MediaCard item={movie} type="movie" />
          </div>
        ))}
      </div>
      <Pagination current={page} total={data.total_pages} basePath="/movies" />
    </div>
  );
}
