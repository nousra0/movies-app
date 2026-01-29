import Image from "next/image";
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

  const year = show.first_air_date ? new Date(show.first_air_date).getFullYear() : null;

  return (
    <div className="container">
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link href="/" className="text-secondary">Home</Link>
          </li>
          <li className="breadcrumb-item">
            <Link href="/tv" className="text-secondary">TV Series</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">{show.name}</li>
        </ol>
      </nav>

      <div className="row">
        <div className="col-md-4 col-lg-3 mb-4">
          <div className="position-relative rounded overflow-hidden shadow" style={{ aspectRatio: "2/3" }}>
            <Image
              src={posterUrl(show.poster_path, "w500")}
              alt={show.name}
              fill
              className="object-fit-cover"
              sizes="(max-width: 768px) 50vw, 25vw"
              priority
            />
          </div>
        </div>
        <div className="col-md-8 col-lg-9">
          {show.backdrop_path && (
            <div className="position-relative rounded overflow-hidden mb-3" style={{ height: 200 }}>
              <Image
                src={backdropUrl(show.backdrop_path)}
                alt=""
                fill
                className="object-fit-cover opacity-50"
                sizes="100vw"
              />
            </div>
          )}
          <h1 className="h2 mb-2">{show.name}</h1>
          <div className="d-flex flex-wrap gap-2 mb-3">
            {year && <span className="badge bg-secondary">{year}</span>}
            {show.genres.map((g) => (
              <span key={g.id} className="badge bg-secondary">{g.name}</span>
            ))}
            <span className="badge bg-secondary">{show.number_of_seasons} seasons</span>
            <span className="badge bg-secondary">{show.number_of_episodes} episodes</span>
            <span className="badge bg-warning text-dark">★ {show.vote_average.toFixed(1)}</span>
          </div>
          {show.tagline && (
            <p className="fst-italic text-secondary mb-3">&ldquo;{show.tagline}&rdquo;</p>
          )}
          <p className="lead text-secondary">{show.overview}</p>
        </div>
      </div>
    </div>
  );
}
