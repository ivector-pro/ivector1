'use client';

/**
 * DataTable Component
 * Reusable data table with sorting, pagination, and row selection
 */

import { useState, useMemo } from 'react';
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './DataTable.module.css';
import LoadingSpinner from './LoadingSpinner';

export default function DataTable({
    columns = [],
    data = [],
    onRowClick,
    selectable = false,
    onSelectionChange,
    pagination = null,
    onPageChange,
    loading = false,
    emptyMessage = 'No data available',
    stickyHeader = false,
    compact = false,
    highlightOnHover = true,
}) {
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
    const [selectedRows, setSelectedRows] = useState(new Set());

    // Handle sorting
    const handleSort = (column) => {
        if (!column.sortable) return;

        setSortConfig(prev => ({
            key: column.key,
            direction: prev.key === column.key && prev.direction === 'asc' ? 'desc' : 'asc',
        }));
    };

    // Sort data
    const sortedData = useMemo(() => {
        if (!sortConfig.key) return data;

        return [...data].sort((a, b) => {
            const aVal = a[sortConfig.key];
            const bVal = b[sortConfig.key];

            if (aVal === bVal) return 0;
            if (aVal === null || aVal === undefined) return 1;
            if (bVal === null || bVal === undefined) return -1;

            const comparison = aVal < bVal ? -1 : 1;
            return sortConfig.direction === 'asc' ? comparison : -comparison;
        });
    }, [data, sortConfig]);

    // Handle row selection
    const handleSelectAll = (e) => {
        const newSelection = e.target.checked
            ? new Set(data.map((_, i) => i))
            : new Set();
        setSelectedRows(newSelection);
        onSelectionChange?.(e.target.checked ? data : []);
    };

    const handleSelectRow = (index) => {
        const newSelection = new Set(selectedRows);
        if (newSelection.has(index)) {
            newSelection.delete(index);
        } else {
            newSelection.add(index);
        }
        setSelectedRows(newSelection);
        onSelectionChange?.(data.filter((_, i) => newSelection.has(i)));
    };

    // Render cell content
    const renderCell = (column, row, rowIndex) => {
        if (column.render) {
            return column.render(row[column.key], row, rowIndex);
        }
        return row[column.key] ?? '-';
    };

    // Loading state
    if (loading) {
        return (
            <div className={styles.loadingContainer}>
                <LoadingSpinner size="lg" message="Loading data..." />
            </div>
        );
    }

    // Empty state
    if (!data.length) {
        return (
            <div className={styles.emptyContainer}>
                <p>{emptyMessage}</p>
            </div>
        );
    }

    return (
        <div className={styles.wrapper}>
            <div className={styles.tableContainer}>
                <table className={`${styles.table} ${compact ? styles.compact : ''}`}>
                    <thead className={stickyHeader ? styles.stickyHeader : ''}>
                        <tr>
                            {selectable && (
                                <th className={styles.checkboxCell}>
                                    <input
                                        type="checkbox"
                                        checked={selectedRows.size === data.length}
                                        onChange={handleSelectAll}
                                        className={styles.checkbox}
                                    />
                                </th>
                            )}
                            {columns.map((column) => (
                                <th
                                    key={column.key}
                                    className={`${styles.headerCell} ${column.sortable ? styles.sortable : ''}`}
                                    style={{ width: column.width }}
                                    onClick={() => handleSort(column)}
                                >
                                    <span className={styles.headerContent}>
                                        {column.label}
                                        {column.sortable && sortConfig.key === column.key && (
                                            <span className={styles.sortIcon}>
                                                {sortConfig.direction === 'asc' ? (
                                                    <ChevronUp size={14} />
                                                ) : (
                                                    <ChevronDown size={14} />
                                                )}
                                            </span>
                                        )}
                                    </span>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {sortedData.map((row, rowIndex) => (
                            <tr
                                key={rowIndex}
                                className={`
                  ${styles.row} 
                  ${highlightOnHover ? styles.hoverable : ''} 
                  ${onRowClick ? styles.clickable : ''}
                  ${selectedRows.has(rowIndex) ? styles.selected : ''}
                `}
                                onClick={() => onRowClick?.(row, rowIndex)}
                            >
                                {selectable && (
                                    <td className={styles.checkboxCell} onClick={(e) => e.stopPropagation()}>
                                        <input
                                            type="checkbox"
                                            checked={selectedRows.has(rowIndex)}
                                            onChange={() => handleSelectRow(rowIndex)}
                                            className={styles.checkbox}
                                        />
                                    </td>
                                )}
                                {columns.map((column) => (
                                    <td key={column.key} className={styles.cell}>
                                        {renderCell(column, row, rowIndex)}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {pagination && (
                <div className={styles.pagination}>
                    <span className={styles.paginationInfo}>
                        Showing {((pagination.page - 1) * pagination.perPage) + 1} - {Math.min(pagination.page * pagination.perPage, pagination.total)} of {pagination.total}
                    </span>
                    <div className={styles.paginationControls}>
                        <button
                            className={styles.paginationButton}
                            onClick={() => onPageChange?.(pagination.page - 1)}
                            disabled={pagination.page <= 1}
                        >
                            <ChevronLeft size={16} />
                        </button>
                        <span className={styles.pageNumber}>Page {pagination.page}</span>
                        <button
                            className={styles.paginationButton}
                            onClick={() => onPageChange?.(pagination.page + 1)}
                            disabled={pagination.page * pagination.perPage >= pagination.total}
                        >
                            <ChevronRight size={16} />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
