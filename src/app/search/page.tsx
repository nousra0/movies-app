import Image from "next/image";
import Link from "next/link";
import { tmdb, posterUrl } from "@/lib/tmdb";
import type { SearchResultItem } from "@/types/tmdb";

interface SearchPageProps {
  searchParams: Promise<{ q?: string; page?: string }>;
}

function SearchCard({ item }: { item: SearchResultItem }) {
  const title = item.title ?? item.name ?? "";
  const href = item.media_type === "movie" ? `/movie/${item.id}` : `/tv/${item.id}`;
  const date = item.release_date ?? item.first_air_date ?? null;
  const year = date ? new Date(date).getFullYear() : "—";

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
            {year} · {item.media_type === "movie" ? "Movie" : "TV"}
          </p>
        </div>
      </Link>
    </div>
  );
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q, page: pageParam } = await searchParams;
  const query = (q ?? "").trim();
  const page = Math.max(1, parseInt(pageParam ?? "1", 10) || 1);

  if (!query) {
    return (
      <div className="container text-center py-5">
        <p className="text-secondary">Enter a search term in the navbar to find movies and TV series.</p>
      </div>
    );
  }

  const data = await tmdb.searchMulti(query, page);
  const results = data.results.filter((r): r is SearchResultItem => r.media_type === "movie" || r.media_type === "tv");

  return (
    <div className="container">
      <h1 className="h3 mb-4">Search: &ldquo;{query}&rdquo;</h1>
      {results.length === 0 ? (
        <p className="text-secondary">No results found.</p>
      ) : (
        <>
          <p className="text-secondary mb-3">{data.total_results} result(s)</p>
          <div className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 row-cols-xl-6 g-3">
            {results.map((item) => (
              <div key={`${item.media_type}-${item.id}`} className="col">
                <SearchCard item={item} />
              </div>
            ))}
          </div>
          {data.total_pages > 1 && (
            <nav className="d-flex justify-content-center mt-4" aria-label="Pagination">
              <ul className="pagination mb-0">
                {page > 1 && (
                  <li className="page-item">
                    <Link className="page-link" href={`/search?q=${encodeURIComponent(query)}&page=${page - 1}`}>
                      Previous
                    </Link>
                  </li>
                )}
                <li className="page-item active">
                  <span className="page-link">{page} / {data.total_pages}</span>
                </li>
                {page < data.total_pages && (
                  <li className="page-item">
                    <Link className="page-link" href={`/search?q=${encodeURIComponent(query)}&page=${page + 1}`}>
                      Next
                    </Link>
                  </li>
                )}
              </ul>
            </nav>
          )}
        </>
      )}
    </div>
  );
}
