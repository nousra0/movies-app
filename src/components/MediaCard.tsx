import Link from "next/link";
import { posterUrl } from "@/lib/tmdb";
import type { MovieResult, TvResult } from "@/types/tmdb";

type Item = MovieResult | TvResult;
const isMovie = (item: Item): item is MovieResult => "title" in item;

interface MediaCardProps {
  item: Item;
  type: "movie" | "tv";
}

export default function MediaCard({ item, type }: MediaCardProps) {
  const title = isMovie(item) ? item.title : item.name;
  const dateStr = isMovie(item) ? item.release_date : item.first_air_date;
  const year = dateStr && dateStr.length >= 4 ? dateStr.slice(0, 4) : "—";
  const href = type === "movie" ? `/movie/${item.id}` : `/tv/${item.id}`;
  const posterSrc = posterUrl(item.poster_path);

  return (
    <article className="media-card card border-0">
      <Link href={href} className="text-decoration-none text-reset d-block h-100">
        <div className="card-poster">
          <img
            src={posterSrc}
            alt={title}
            loading="lazy"
            decoding="async"
          />
          <span className="rating-badge">★ {item.vote_average.toFixed(1)}</span>
          <div className="overlay">
            <span>View details</span>
          </div>
        </div>
        <div className="card-body">
          <h3 className="card-title">{title}</h3>
          <p className="card-meta mb-0">
            {year} · {type === "movie" ? "Movie" : "TV"}
          </p>
        </div>
      </Link>
    </article>
  );
}
