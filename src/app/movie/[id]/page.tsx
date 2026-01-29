import Link from "next/link";
import { notFound } from "next/navigation";
import { tmdb, posterUrl, backdropUrl } from "@/lib/tmdb";

interface MoviePageProps {
  params: Promise<{ id: string }>;
}

export default async function MoviePage({ params }: MoviePageProps) {
  const { id } = await params;
  const movieId = parseInt(id, 10);
  if (Number.isNaN(movieId)) notFound();

  let movie;
  try {
    movie = await tmdb.getMovieDetails(movieId);
  } catch {
    notFound();
  }

  const year = movie.release_date && movie.release_date.length >= 4 ? movie.release_date.slice(0, 4) : null;

  return (
    <div className="container">
      <nav aria-label="breadcrumb" className="breadcrumb-custom">
        <ol className="breadcrumb mb-0">
          <li className="breadcrumb-item">
            <Link href="/">Home</Link>
          </li>
          <li className="breadcrumb-item">
            <Link href="/movies">Movies</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">{movie.title}</li>
        </ol>
      </nav>

      <div className="row align-items-start">
        <div className="col-md-4 col-lg-3 mb-4 mb-md-0">
          <div className="detail-poster position-relative" style={{ aspectRatio: "2/3" }}>
            <img
              src={posterUrl(movie.poster_path, "w500")}
              alt={movie.title}
              className="w-100 h-100 object-fit-cover"
              fetchPriority="high"
            />
          </div>
        </div>
        <div className="col-md-8 col-lg-9 ps-md-4">
          {movie.backdrop_path && (
            <div className="detail-hero mb-4">
              <img
                src={backdropUrl(movie.backdrop_path)}
                alt=""
              />
              <div className="hero-overlay" />
            </div>
          )}
          <h1 className="font-display mb-3" style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}>
            {movie.title}
          </h1>
          <div className="detail-badges d-flex flex-wrap gap-2 mb-3">
            {year && <span className="badge">{year}</span>}
            {movie.genres.map((g) => (
              <span key={g.id} className="badge">{g.name}</span>
            ))}
            {movie.runtime != null && (
              <span className="badge">{movie.runtime} min</span>
            )}
            <span className="badge badge-rating">★ {movie.vote_average.toFixed(1)}</span>
          </div>
          {movie.tagline && (
            <p className="detail-tagline mb-3">&ldquo;{movie.tagline}&rdquo;</p>
          )}
          <p className="detail-overview mb-0">{movie.overview}</p>
        </div>
      </div>
    </div>
  );
}
