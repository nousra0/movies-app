import Image from "next/image";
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

  const year = movie.release_date ? new Date(movie.release_date).getFullYear() : null;

  return (
    <div className="container">
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link href="/" className="text-secondary">Home</Link>
          </li>
          <li className="breadcrumb-item">
            <Link href="/movies" className="text-secondary">Movies</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">{movie.title}</li>
        </ol>
      </nav>

      <div className="row">
        <div className="col-md-4 col-lg-3 mb-4">
          <div className="position-relative rounded overflow-hidden shadow" style={{ aspectRatio: "2/3" }}>
            <Image
              src={posterUrl(movie.poster_path, "w500")}
              alt={movie.title}
              fill
              className="object-fit-cover"
              sizes="(max-width: 768px) 50vw, 25vw"
              priority
            />
          </div>
        </div>
        <div className="col-md-8 col-lg-9">
          {movie.backdrop_path && (
            <div className="position-relative rounded overflow-hidden mb-3" style={{ height: 200 }}>
              <Image
                src={backdropUrl(movie.backdrop_path)}
                alt=""
                fill
                className="object-fit-cover opacity-50"
                sizes="100vw"
              />
            </div>
          )}
          <h1 className="h2 mb-2">{movie.title}</h1>
          <div className="d-flex flex-wrap gap-2 mb-3">
            {year && <span className="badge bg-secondary">{year}</span>}
            {movie.genres.map((g) => (
              <span key={g.id} className="badge bg-secondary">{g.name}</span>
            ))}
            {movie.runtime != null && (
              <span className="badge bg-secondary">{movie.runtime} min</span>
            )}
            <span className="badge bg-warning text-dark">★ {movie.vote_average.toFixed(1)}</span>
          </div>
          {movie.tagline && (
            <p className="fst-italic text-secondary mb-3">&ldquo;{movie.tagline}&rdquo;</p>
          )}
          <p className="lead text-secondary">{movie.overview}</p>
        </div>
      </div>
    </div>
  );
}
