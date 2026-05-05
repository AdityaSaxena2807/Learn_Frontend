import React from "react";

function Pagination({ totalPages, currentPage, setCurrentPage }) {
  let pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {pages.map((page, index) => (
        <button
          key={index}
          onClick={() => setCurrentPage(page)}
          className={`rounded-md border px-3 py-1.5 text-sm font-medium shadow-sm transition
            ${
              currentPage === page
                ? "border-black bg-black text-white"
                : "border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
            }`}
        >
          {page}
        </button>
      ))}
    </div>
  );
}

export default Pagination;