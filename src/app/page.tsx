import Link from "next/link";
import { tmdb } from "@/lib/tmdb";
import MediaCard from "@/components/MediaCard";

export default async function HomePage() {
  let trendingMovies;
  let trendingTv;
  try {
    [trendingMovies, trendingTv] = await Promise.all([
      tmdb.getTrendingMovies(1),
      tmdb.getTrendingTv(1),
    ]);
  } catch (e) {
    return (
      <div className="container text-center py-5">
        <div className="alert alert-warning mx-auto" style={{ maxWidth: "32rem" }}>
          <strong>API key required.</strong> Add <code>NEXT_PUBLIC_TMDB_API_KEY</code> to <code>.env.local</code> (see <code>.env.local.example</code>). Get a free API key at{" "}
          <a href="https://www.themoviedb.org/settings/api" target="_blank" rel="noopener noreferrer" className="alert-link">themoviedb.org</a>.
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <section className="mb-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="h4 mb-0">Trending Movies</h2>
          <Link href="/movies" className="btn btn-outline-secondary btn-sm">
            View all
          </Link>
        </div>
        <div className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 row-cols-xl-6 g-3">
          {trendingMovies.results.slice(0, 12).map((movie) => (
            <div key={movie.id} className="col">
              <MediaCard item={movie} type="movie" />
            </div>
          ))}
        </div>
      </section>

      <section className="mb-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="h4 mb-0">Trending TV Series</h2>
          <Link href="/tv" className="btn btn-outline-secondary btn-sm">
            View all
          </Link>
        </div>
        <div className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 row-cols-xl-6 g-3">
          {trendingTv.results.slice(0, 12).map((show) => (
            <div key={show.id} className="col">
              <MediaCard item={show} type="tv" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
