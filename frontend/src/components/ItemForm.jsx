import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const ItemForm = ({ item, onSubmit, onClose }) => {
    const [formData, setFormData] = useState({
        name: '',
        category: '',
        quantity: 0,
        price: 0,
        description: ''
    });

    useEffect(() => {
        if (item) {
            setFormData({
                name: item.name || '',
                category: item.category || '',
                quantity: item.quantity || 0,
                price: item.price || 0,
                description: item.description || ''
            });
        }
    }, [item]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'quantity' || name === 'price' ? Number(value) : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <div className="modal-overlay">
            <div className="glass-panel modal-content">
                <div className="modal-header">
                    <h2>{item ? 'Edit Item' : 'Add New Item'}</h2>
                    <button className="close-btn" onClick={onClose}><X size={24} /></button>
                </div>
                
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="name">Name</label>
                        <input 
                            type="text" 
                            id="name" 
                            name="name" 
                            className="input" 
                            value={formData.name} 
                            onChange={handleChange} 
                            required 
                        />
                    </div>
                    
                    <div className="input-group">
                        <label htmlFor="category">Category</label>
                        <input 
                            type="text" 
                            id="category" 
                            name="category" 
                            className="input" 
                            value={formData.category} 
                            onChange={handleChange} 
                            required 
                        />
                    </div>
                    
                    <div className="flex gap-4">
                        <div className="input-group" style={{ flex: 1 }}>
                            <label htmlFor="quantity">Quantity</label>
                            <input 
                                type="number" 
                                id="quantity" 
                                name="quantity" 
                                min="0" 
                                className="input" 
                                value={formData.quantity} 
                                onChange={handleChange} 
                                required 
                            />
                        </div>
                        <div className="input-group" style={{ flex: 1 }}>
                            <label htmlFor="price">Price ($)</label>
                            <input 
                                type="number" 
                                id="price" 
                                name="price" 
                                min="0" 
                                step="0.01" 
                                className="input" 
                                value={formData.price} 
                                onChange={handleChange} 
                                required 
                            />
                        </div>
                    </div>
                    
                    <div className="input-group">
                        <label htmlFor="description">Description (Optional)</label>
                        <textarea 
                            id="description" 
                            name="description" 
                            className="input" 
                            rows="3" 
                            value={formData.description} 
                            onChange={handleChange}
                        ></textarea>
                    </div>
                    
                    <div className="flex justify-between mt-4">
                        <button type="button" className="btn btn-danger" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn btn-primary">{item ? 'Update Item' : 'Save Item'}</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ItemForm;
