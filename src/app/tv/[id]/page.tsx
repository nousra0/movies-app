import Link from "next/link";
import { notFound } from "next/navigation";
import { tmdb, posterUrl, backdropUrl } from "@/lib/tmdb";

interface TvPageProps {
  params: Promise<{ id: string }>;
}

export default async function TvPage({ params }: TvPageProps) {
  const { id } = await params;
  const tvId = parseInt(id, 10);
  if (Number.isNaN(tvId)) notFound();

  let show;
  try {
    show = await tmdb.getTvDetails(tvId);
  } catch {
    notFound();
  }

  const year = show.first_air_date && show.first_air_date.length >= 4 ? show.first_air_date.slice(0, 4) : null;

  return (
    <div className="container">
      <nav aria-label="breadcrumb" className="breadcrumb-custom">
        <ol className="breadcrumb mb-0">
          <li className="breadcrumb-item">
            <Link href="/">Home</Link>
          </li>
          <li className="breadcrumb-item">
            <Link href="/tv">TV Series</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">{show.name}</li>
        </ol>
      </nav>

      <div className="row align-items-start">
        <div className="col-md-4 col-lg-3 mb-4 mb-md-0">
          <div className="detail-poster position-relative" style={{ aspectRatio: "2/3" }}>
            <img
              src={posterUrl(show.poster_path, "w500")}
              alt={show.name}
              className="w-100 h-100 object-fit-cover"
              fetchPriority="high"
            />
          </div>
        </div>
        <div className="col-md-8 col-lg-9 ps-md-4">
          {show.backdrop_path && (
            <div className="detail-hero mb-4">
              <img
                src={backdropUrl(show.backdrop_path)}
                alt=""
              />
              <div className="hero-overlay" />
            </div>
          )}
          <h1 className="font-display mb-3" style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}>
            {show.name}
          </h1>
          <div className="detail-badges d-flex flex-wrap gap-2 mb-3">
            {year && <span className="badge">{year}</span>}
            {show.genres.map((g) => (
              <span key={g.id} className="badge">{g.name}</span>
            ))}
            <span className="badge">{show.number_of_seasons} seasons</span>
            <span className="badge">{show.number_of_episodes} episodes</span>
            <span className="badge badge-rating">★ {show.vote_average.toFixed(1)}</span>
          </div>
          {show.tagline && (
            <p className="detail-tagline mb-3">&ldquo;{show.tagline}&rdquo;</p>
          )}
          <p className="detail-overview mb-0">{show.overview}</p>
        </div>
      </div>
    </div>
  );
}
