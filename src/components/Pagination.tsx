import Link from "next/link";

interface PaginationProps {
  current: number;
  total: number;
  basePath: string;
  /** When set (e.g. search query), appends ?q=... to links for search page */
  searchQuery?: string;
}

/** Build array of page numbers and ellipsis (e.g. [1, "ellipsis", 5, 6, 7, "ellipsis", 20]) */
function getPageItems(current: number, total: number): (number | "ellipsis")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const items: (number | "ellipsis")[] = [1];
  const showLeft = current > 2;
  const showRight = current < total - 1;
  if (showLeft) {
    if (current > 3) items.push("ellipsis");
    items.push(current - 1);
  }
  if (current !== 1 && current !== total) items.push(current);
  if (showRight) {
    items.push(current + 1);
    if (current < total - 2) items.push("ellipsis");
  }
  if (total > 1 && current + 1 < total) items.push(total);
  return items;
}

function pageHref(basePath: string, page: number, searchQuery?: string): string {
  const params = new URLSearchParams();
  if (searchQuery) params.set("q", searchQuery);
  params.set("page", String(page));
  return `${basePath}?${params.toString()}`;
}

export default function Pagination({ current, total, basePath, searchQuery }: PaginationProps) {
  if (total <= 1) return null;

  const prevPage = current > 1 ? current - 1 : null;
  const nextPage = current < total ? current + 1 : null;
  const pageItems = getPageItems(current, total);

  const linkClass = "pagination-creative__link";
  const activeClass = "pagination-creative__link--active";
  const disabledClass = "pagination-creative__link--disabled";
  const href = (p: number) => pageHref(basePath, p, searchQuery);

  return (
    <nav className="pagination-creative" aria-label="Pagination">
      <div className="pagination-creative__inner">
        {/* Previous */}
        {prevPage ? (
          <Link
            href={href(prevPage)}
            className={`${linkClass} pagination-creative__arrow`}
            aria-label="Previous page"
          >
            <span className="pagination-creative__arrow-icon" aria-hidden>←</span>
            <span className="pagination-creative__arrow-text">Prev</span>
          </Link>
        ) : (
          <span className={`${linkClass} ${disabledClass} pagination-creative__arrow`} aria-disabled="true">
            <span className="pagination-creative__arrow-icon" aria-hidden>←</span>
            <span className="pagination-creative__arrow-text">Prev</span>
          </span>
        )}

        <div className="pagination-creative__numbers">
          {pageItems.map((item, i) =>
            item === "ellipsis" ? (
              <span key={`ellipsis-${i}`} className="pagination-creative__ellipsis" aria-hidden>
                ···
              </span>
            ) : (
              current === item ? (
                <span
                  key={item}
                  className={`${linkClass} ${activeClass}`}
                  aria-current="page"
                  aria-label={`Page ${item}`}
                >
                  {item}
                </span>
              ) : (
                <Link
                  key={item}
                  href={href(item)}
                  className={linkClass}
                  aria-label={`Page ${item}`}
                >
                  {item}
                </Link>
              )
            )
          )}
        </div>

        {/* Next */}
        {nextPage ? (
          <Link
            href={href(nextPage)}
            className={`${linkClass} pagination-creative__arrow`}
            aria-label="Next page"
          >
            <span className="pagination-creative__arrow-text">Next</span>
            <span className="pagination-creative__arrow-icon" aria-hidden>→</span>
          </Link>
        ) : (
          <span className={`${linkClass} ${disabledClass} pagination-creative__arrow`} aria-disabled="true">
            <span className="pagination-creative__arrow-text">Next</span>
            <span className="pagination-creative__arrow-icon" aria-hidden>→</span>
          </span>
        )}
      </div>
      <p className="pagination-creative__summary" aria-live="polite">
        Page <strong>{current}</strong> of <strong>{total}</strong>
      </p>
    </nav>
  );
}
