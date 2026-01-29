import Link from "next/link";
import { tmdb, posterUrl, TMDB_MAX_PAGE } from "@/lib/tmdb";
import type { SearchResultItem } from "@/types/tmdb";
import Pagination from "@/components/Pagination";

interface SearchPageProps {
  searchParams: Promise<{ q?: string; page?: string }>;
}

function SearchCard({ item }: { item: SearchResultItem }) {
  const title = item.title ?? item.name ?? "";
  const href = item.media_type === "movie" ? `/movie/${item.id}` : `/tv/${item.id}`;
  const dateStr = item.release_date ?? item.first_air_date ?? null;
  const year = dateStr && dateStr.length >= 4 ? dateStr.slice(0, 4) : "—";
  const posterSrc = posterUrl(item.poster_path);

  return (
    <article className="media-card card border-0">
      <Link href={href} className="text-decoration-none text-reset d-block h-100">
        <div className="card-poster">
          <img
            src={posterSrc}
            alt={title}
            className="w-100 h-100 object-fit-cover"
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
            {year} · {item.media_type === "movie" ? "Movie" : "TV"}
          </p>
        </div>
      </Link>
    </article>
  );
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q, page: pageParam } = await searchParams;
  const query = (q ?? "").trim();
  const page = Math.max(1, parseInt(pageParam ?? "1", 10) || 1);

  if (!query) {
    return (
      <div className="container text-center py-5">
        <p className="search-empty">
          Use the search bar above to find movies and TV series.
        </p>
      </div>
    );
  }

  const pageNum = Math.min(TMDB_MAX_PAGE, Math.max(1, page));
  const data = await tmdb.searchMulti(query, pageNum);
  const results = data.results.filter((r): r is SearchResultItem => r.media_type === "movie" || r.media_type === "tv");
  const totalPages = Math.min(data.total_pages, TMDB_MAX_PAGE);

  return (
    <div className="container">
      <h1 className="page-title font-display">Search: &ldquo;{query}&rdquo;</h1>
      {results.length === 0 ? (
        <p className="search-empty">No results found for &ldquo;{query}&rdquo;.</p>
      ) : (
        <>
          <p className="text-secondary mb-4">{data.total_results} result(s)</p>
          <div className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 row-cols-xl-6 g-4">
            {results.map((item) => (
              <div key={`${item.media_type}-${item.id}`} className="col">
                <SearchCard item={item} />
              </div>
            ))}
          </div>
          <Pagination
            current={pageNum}
            total={totalPages}
            basePath="/search"
            searchQuery={query}
          />
        </>
      )}
    </div>
  );
}
