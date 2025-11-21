import React from "react";

export default function Pagination({ current, totalPages, onPageChange }) {
    if (totalPages <= 1) return null;

    // create windowed pagination (previous 2, next 2)
    const pages = [];
    const start = Math.max(1, current - 2);
    const end = Math.min(totalPages, current + 2);
    for (let i = start; i <= end; i++) pages.push(i);

    return (
        <div className="pagination">
            <button className="page-btn" onClick={() => onPageChange(1)} disabled={current === 1}>« First</button>
            <button className="page-btn" onClick={() => onPageChange(Math.max(1, current - 1))} disabled={current === 1}>‹ Prev</button>

            {start > 1 && <span className="dots">…</span>}

            {pages.map(p => (
                <button
                    key={p}
                    className={`page-num ${p === current ? "active" : ""}`}
                    onClick={() => onPageChange(p)}
                >
                    {p}
                </button>
            ))}

            {end < totalPages && <span className="dots">…</span>}

            <button className="page-btn" onClick={() => onPageChange(Math.min(totalPages, current + 1))} disabled={current === totalPages}>Next ›</button>
            <button className="page-btn" onClick={() => onPageChange(totalPages)} disabled={current === totalPages}>Last »</button>
        </div>
    );
}
