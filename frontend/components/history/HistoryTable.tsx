import type { HistoryItem } from '../../types/history';
import HistoryRow from './HistoryRow';
import classes from './HistoryTable.module.css';

interface HistoryTableProps {
    items: HistoryItem[];
}

export default function HistoryTable({ items }: HistoryTableProps) {
    const { table, header, headerCell, headerCellRight, body, emptyState, emptyText } = classes;

    return (
        <div className={table}>
            {/* Шапка таблицы */}
            <div className={header}>
                <span className={headerCell}>FILE NAME</span>
                <span className={headerCell}>OPERATION</span>
                <span className={headerCell}>SIZE</span>
                <span className={headerCell}>DATE</span>
                <span className={headerCellRight}>ACTIONS</span>
            </div>

            {/* Тело таблицы */}
            <div className={body}>
                {items.length === 0 ? (
                    <div className={emptyState}>
                        <p className={emptyText}>No conversion history yet</p>
                    </div>
                ) : (
                    items.map((item) => (
                        <HistoryRow key={item.id} item={item} />
                    ))
                )}
            </div>
        </div>
    );
}
