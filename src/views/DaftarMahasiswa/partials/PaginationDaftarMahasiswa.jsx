import React from "react";
import {Lucide} from "@/base-components";

export default function PaginationDaftarMahasiswa({  total, limit, currentPage,paginate }) {
  const totalPages = Math.ceil(total/limit);
  const pageNumbers = [];


    let startPage, endPage;

    if (totalPages <= 5) {
      startPage = 1;
      endPage = totalPages;
    } else {
      if (currentPage <= 3) {
        startPage = 1;
        endPage = 5;
      } else if (currentPage + 2 >= totalPages) {
        startPage = totalPages - 4;
        endPage = totalPages;
      } else {
        startPage = currentPage - 2;
        endPage = currentPage + 2;
      }
    }



    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }

    return (
        <div className="intro-y col-span-12 flex flex-wrap sm:flex-row sm:flex-nowrap items-center mt-5">
            <nav className="w-full sm:w-auto sm:mr-auto">
                <ul className={`pagination ${currentPage === totalPages ? 'disabled' : ''}`}>
                    <li className="page-item">
                        <a className="page-link" href="#" onClick={() => paginate(currentPage - 1)}>
                            <Lucide icon="ChevronLeft" className="w-4 h-4" /> Prev
                        </a>
                    </li>
                    {pageNumbers.map((page) => (
                        <li key={page} className={`page-item ${currentPage === page ? 'active' : ''}`}>
                            <a className="page-link" href="#" onClick={() => paginate(page)}>
                                {page}
                            </a>
                        </li>
                    ))}
                    <li className="page-item">
                        <a className="page-link" href="#" onClick={() => paginate(currentPage + 1)}>
                             Next <Lucide icon="ChevronRight" className="w-4 h-4" />
                        </a>
                    </li>
                </ul>
            </nav>
        </div>
    )
}
