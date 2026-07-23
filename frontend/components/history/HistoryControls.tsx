'use client';

import classes from './HistoryControls.module.css';
import SearchIcon from '../../public/icons/common/Search';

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
