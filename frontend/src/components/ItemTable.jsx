import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';

const ItemTable = ({ items, onEdit, onDelete }) => {
    return (
        <div className="table-container glass-panel">
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Quantity</th>
                        <th>Price</th>
                        <th className="text-right">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {items.length === 0 ? (
                        <tr>
                            <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                                No items found.
                            </td>
                        </tr>
                    ) : (
                        items.map((item) => (
                            <tr key={item._id}>
                                <td style={{ fontWeight: 500, color: 'var(--text-main)' }}>{item.name}</td>
                                <td>
                                    <span style={{
                                        background: 'rgba(99, 102, 241, 0.2)',
                                        color: '#818cf8',
                                        padding: '4px 8px',
                                        borderRadius: '4px',
                                        fontSize: '0.8rem'
                                    }}>
                                        {item.category}
                                    </span>
                                </td>
                                <td>{item.quantity}</td>
                                <td>${item.price.toFixed(2)}</td>
                                <td>
                                    <div className="flex gap-2 justify-end">
                                        <button className="btn-icon" onClick={() => onEdit(item)} title="Edit">
                                            <Edit2 size={16} />
                                        </button>
                                        <button
                                            className="btn-icon"
                                            onClick={() => {
                                                if (window.confirm('Are you sure you want to delete this item?')) {
                                                    onDelete(item._id);
                                                }
                                            }}
                                            title="Delete"
                                            style={{ color: 'var(--danger)' }}
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default ItemTable;
