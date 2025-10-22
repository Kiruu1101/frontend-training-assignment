import React from "react";

interface PaginationProps {
  currentPage: number; // current active page
  totalPages: number;  // total number of pages
  onPageChange: (page: number) => void; // callback for changing page
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="pagination">
      {/* First Page */}
      <button
        onClick={() => onPageChange(1)}
        disabled={currentPage === 1}
        title="First Page"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <path d="M11 3L7 8l4 5V3z" /> {/* double arrow */}
          <path d="M5 3H6v10H5V3z" /> {/* vertical line */}
        </svg>
      </button>

      {/* Previous Page */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        title="Previous Page"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <path d="M9 3L5 8l4 5V3z" /> {/* single left arrow */}
        </svg>
      </button>

      {/* Page Numbers */}
      {pages.map((page) => (
        <button
          key={page}
          className={page === currentPage ? "active" : ""}
          onClick={() => onPageChange(page)}
        >
          {page}
        </button>
      ))}

      {/* Next Page */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        title="Next Page"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <path d="M7 3l4 5-4 5V3z" /> {/* single right arrow */}
        </svg>
      </button>

      {/* Last Page */}
      <button
        onClick={() => onPageChange(totalPages)}
        disabled={currentPage === totalPages}
        title="Last Page"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <path d="M5 3l4 5-4 5V3z" /> {/* double arrow */}
          <path d="M9 3h1v10H9V3z" /> {/* vertical line */}
        </svg>
      </button>
    </div>
  );
};

export default Pagination;
