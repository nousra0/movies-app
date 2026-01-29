import Link from "next/link";

interface PaginationProps {
  current: number;
  total: number;
  basePath: string;
}

export default function Pagination({ current, total, basePath }: PaginationProps) {
  if (total <= 1) return null;

  const prev = current > 1 ? current - 1 : null;
  const next = current < total ? current + 1 : null;

  return (
    <nav className="d-flex justify-content-center mt-4" aria-label="Pagination">
      <ul className="pagination mb-0">
        <li className={`page-item ${prev ? "" : "disabled"}`}>
          {prev ? (
            <Link className="page-link" href={`${basePath}?page=${prev}`}>
              Previous
            </Link>
          ) : (
            <span className="page-link">Previous</span>
          )}
        </li>
        <li className="page-item active" aria-current="page">
          <span className="page-link">
            {current} / {total}
          </span>
        </li>
        <li className={`page-item ${next ? "" : "disabled"}`}>
          {next ? (
            <Link className="page-link" href={`${basePath}?page=${next}`}>
              Next
            </Link>
          ) : (
            <span className="page-link">Next</span>
          )}
        </li>
      </ul>
    </nav>
  );
}
