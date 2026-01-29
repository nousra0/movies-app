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
        <div className="alert alert-api mx-auto" style={{ maxWidth: "32rem" }}>
          <strong>API key required.</strong> Add <code>NEXT_PUBLIC_TMDB_API_KEY</code> to <code>.env.local</code> (see <code>.env.local.example</code>). Get a free API key at{" "}
          <a href="https://www.themoviedb.org/settings/api" target="_blank" rel="noopener noreferrer">themoviedb.org</a>.
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <header className="text-center mb-5 pb-4">
        <p className="text-secondary text-uppercase small fw-semibold mb-2" style={{ letterSpacing: "0.15em" }}>
          Discover
        </p>
        <h1 className="font-display mb-2" style={{ fontSize: "clamp(2.5rem, 8vw, 4rem)" }}>
          What to watch
        </h1>
        <p className="text-secondary mx-auto" style={{ maxWidth: "28rem" }}>
          Trending movies and TV series this week. Pick your next favorite.
        </p>
      </header>

      <section className="mb-5">
        <div className="section-header">
          <div>
            <h2>Trending Movies</h2>
            <div className="section-accent" />
          </div>
          <Link href="/movies" className="btn-view-all text-decoration-none">
            View all
          </Link>
        </div>
        <div className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 row-cols-xl-6 g-4">
          {trendingMovies.results.slice(0, 12).map((movie) => (
            <div key={movie.id} className="col">
              <MediaCard item={movie} type="movie" />
            </div>
          ))}
        </div>
      </section>

      <section className="mb-5">
        <div className="section-header">
          <div>
            <h2>Trending TV Series</h2>
            <div className="section-accent" />
          </div>
          <Link href="/tv" className="btn-view-all text-decoration-none">
            View all
          </Link>
        </div>
        <div className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 row-cols-xl-6 g-4">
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
