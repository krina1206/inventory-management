import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({ page, totalPages, onPageChange }) => {
    if (totalPages <= 1) return null;

    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    return (
        <div className="pagination">
            <button 
                className="page-btn flex items-center justify-center" 
                disabled={page === 1}
                onClick={() => onPageChange(page - 1)}
            >
                <ChevronLeft size={16} />
            </button>
            
            {pages.map(p => (
                <button 
                    key={p} 
                    className={`page-btn ${page === p ? 'active' : ''}`}
                    onClick={() => onPageChange(p)}
                >
                    {p}
                </button>
            ))}
            
            <button 
                className="page-btn flex items-center justify-center" 
                disabled={page === totalPages}
                onClick={() => onPageChange(page + 1)}
            >
                <ChevronRight size={16} />
            </button>
        </div>
    );
};

export default Pagination;
