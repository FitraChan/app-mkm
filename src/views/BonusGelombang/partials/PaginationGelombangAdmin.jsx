import React from "react";
import {Lucide} from "@/base-components";

export default function PaginationGelombangAdmin({ total, limit, currentPage, onPageChange }) {
    const totalPages = Math.ceil(total / limit);
    const pageNumbers = [];

    for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
    }

    const handleClick = (page) => {
        onPageChange(page);
    }


    return (
        <>
            <div className="intro-y col-span-12 flex flex-wrap sm:flex-row sm:flex-nowrap items-center mt-5">
                <nav className="w-full sm:w-auto sm:mr-auto">
                    <ul className="pagination">
                        <li className="page-item">
                            <a className="page-link" href="#" onClick={() => handleClick(currentPage - 1)}>
                                <Lucide icon="ChevronLeft" className="w-4 h-4" />
                            </a>
                        </li>
                        {pageNumbers.map((page) => (
                            <li key={page} className={`page-item ${currentPage === page ? 'active' : ''}`}>
                                <a className="page-link" href="#" onClick={() => handleClick(page)}>
                                    {page}
                                </a>
                            </li>
                        ))}
                        <li className="page-item">
                            <a className="page-link" href="#" onClick={() => handleClick(currentPage + 1)}>
                                <Lucide icon="ChevronRight" className="w-4 h-4" />
                            </a>
                        </li>
                    </ul>
                </nav>
            </div>
        </>
    )
}
