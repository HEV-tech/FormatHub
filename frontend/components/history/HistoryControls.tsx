'use client';

import type { SVGProps } from 'react';
import classes from './HistoryControls.module.css';

function SearchIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="2" />
            <path
                d="M13.5 13.5L18 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
            />
        </svg>
    );
}

export default function HistoryControls() {
    const {
        controls,
        titleBlock,
        heading,
        subtitle,
        controlsBar,
        searchWrapper,
        searchIcon,
        searchInput,
        clearButton,
    } = classes;

    return (
        <div className={controls}>
            {/* Заголовок */}
            <div className={titleBlock}>
                <h1 className={heading}>Operation History</h1>
                <p className={subtitle}>
                    View and manage your recent conversions and file operations.
                </p>
            </div>

            {/* Контролы: поиск + Clear all */}
            <div className={controlsBar}>
                <div className={searchWrapper}>
                    <SearchIcon className={searchIcon} />
                    <input
                        type="text"
                        className={searchInput}
                        placeholder="Search files..."
                    />
                </div>
                <button className={clearButton} type="button">
                    Clear all
                </button>
            </div>
        </div>
    );
}
