interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  const clampedPage = Math.min(Math.max(1, currentPage), totalPages);

  return (
    <nav className="pagination" aria-label="Pagination">
      <button
        type="button"
        disabled={clampedPage <= 1}
        onClick={() => onPageChange(clampedPage - 1)}
      >
        &lt;
      </button>

      <label>
        <span className="sr-only">Page</span>
        <select value={clampedPage} onChange={(e) => onPageChange(Number(e.target.value))}>
          {Array.from({ length: totalPages }, (_, i) => {
            const pageNumber = i + 1;
            return (
              <option key={pageNumber} value={pageNumber}>
                {pageNumber}
              </option>
            );
          })}
        </select>
      </label>

      <span>of {totalPages}</span>

      <button
        type="button"
        disabled={clampedPage >= totalPages}
        onClick={() => onPageChange(clampedPage + 1)}
      >
        &gt;
      </button>
    </nav>
  );
}
