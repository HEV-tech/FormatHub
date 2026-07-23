'use client';

import type { SVGProps } from 'react';
import classes from './HistoryPagination.module.css';

function ChevronLeft(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            width="6"
            height="12"
            viewBox="0 0 6 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            <path
                d="M5 1L1 6L5 11"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

function ChevronRight(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            width="6"
            height="12"
            viewBox="0 0 6 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            <path
                d="M1 1L5 6L1 11"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

interface HistoryPaginationProps {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
    onPageChange: (page: number) => void;
}

export default function HistoryPagination({
    currentPage,
    totalPages,
    totalItems,
    itemsPerPage,
    onPageChange,
}: HistoryPaginationProps) {
    const {
        pagination,
        info,
        pages,
        pageBtn,
        pageBtnActive,
        pageNav,
        pageNavDisabled,
    } = classes;

    const startItem = (currentPage - 1) * itemsPerPage + 1;
    const endItem = Math.min(currentPage * itemsPerPage, totalItems);

    const pageNumbers: number[] = [];
    for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
    }

    return (
        <div className={pagination}>
            <div className={info}>
                Showing {startItem}-{endItem} of {totalItems}
            </div>
            <div className={pages}>
                <button
                    className={`${pageNav} ${currentPage === 1 ? pageNavDisabled : ''}`}
                    type="button"
                    disabled={currentPage === 1}
                    onClick={() => onPageChange(currentPage - 1)}
                    aria-label="Previous page"
                >
                    <ChevronLeft />
                </button>
                {pageNumbers.map((num) => (
                    <button
                        key={num}
                        className={`${pageBtn} ${num === currentPage ? pageBtnActive : ''}`}
                        type="button"
                        onClick={() => onPageChange(num)}
                    >
                        {num}
                    </button>
                ))}
                <button
                    className={`${pageNav} ${currentPage === totalPages ? pageNavDisabled : ''}`}
                    type="button"
                    disabled={currentPage === totalPages}
                    onClick={() => onPageChange(currentPage + 1)}
                    aria-label="Next page"
                >
                    <ChevronRight />
                </button>
            </div>
        </div>
    );
}
