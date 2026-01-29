import Image from "next/image";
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
  const date = isMovie(item) ? item.release_date : item.first_air_date;
  const href = type === "movie" ? `/movie/${item.id}` : `/tv/${item.id}`;

  return (
    <div className="card h-100 shadow-sm">
      <Link href={href} className="text-decoration-none">
        <div className="position-relative" style={{ aspectRatio: "2/3" }}>
          <Image
            src={posterUrl(item.poster_path)}
            alt={title}
            fill
            className="card-img-top object-fit-cover"
            sizes="(max-width: 576px) 50vw, (max-width: 992px) 33vw, 20vw"
          />
          <span className="position-absolute top-0 end-0 badge bg-warning text-dark m-2">
            {item.vote_average.toFixed(1)} ★
          </span>
        </div>
        <div className="card-body">
          <h5 className="card-title text-truncate">{title}</h5>
          <p className="card-text small text-secondary mb-0">
            {date ? new Date(date).getFullYear() : "—"} · {type === "movie" ? "Movie" : "TV"}
          </p>
        </div>
      </Link>
    </div>
  );
}
