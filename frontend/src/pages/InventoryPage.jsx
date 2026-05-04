import React, { useState, useEffect } from 'react';
import { Plus, Search } from 'lucide-react';
import api from '../api/axiosConfig';
import ItemTable from '../components/ItemTable';
import ItemForm from '../components/ItemForm';
import Pagination from '../components/Pagination';

const InventoryPage = () => {
    const [items, setItems] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [search, setSearch] = useState('');

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const fetchItems = async () => {
        setIsLoading(true);
        try {
            const res = await api.get(`/items?page=${page}&limit=5&search=${search}`);
            setItems(res.data.data);
            setTotalPages(res.data.totalPages);
        } catch (error) {
            console.error('Error fetching items:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        // debounce search
        const delayDebounceFn = setTimeout(() => {
            fetchItems();
        }, 300);

        return () => clearTimeout(delayDebounceFn);
    }, [search, page]);

    const handleSearchChange = (e) => {
        setSearch(e.target.value);
        setPage(1); // reset to page 1 on new search
    };

    const handleSaveItem = async (formData) => {
        try {
            if (editingItem) {
                await api.put(`/items/${editingItem._id}`, formData);
            } else {
                await api.post('/items', formData);
            }
            setIsModalOpen(false);
            setEditingItem(null);
            fetchItems();
        } catch (error) {
            console.error('Error saving item:', error);
            alert(error.response?.data?.message || 'Error saving item');
        }
    };

    const handleDeleteItem = async (id) => {
        try {
            await api.delete(`/items/${id}`);
            fetchItems();
        } catch (error) {
            console.error('Error deleting item:', error);
        }
    };

    const openAddModal = () => {
        setEditingItem(null);
        setIsModalOpen(true);
    };

    const openEditModal = (item) => {
        setEditingItem(item);
        setIsModalOpen(true);
    };

    return (
        <div className="container">
            <div className="header">
                <div>
                    <h1 className="title">Inventory Management System </h1>
                </div>
                <button className="btn btn-primary" onClick={openAddModal}>
                    <Plus size={20} /> Add New Item
                </button>
            </div>

            <div className="glass-panel" style={{ padding: '16px', marginBottom: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
                <div className="search-bar">
                    <Search size={18} color="var(--text-muted)" />
                    <input
                        type="text"
                        placeholder="Search items by name or category..."
                        value={search}
                        onChange={handleSearchChange}
                    />
                </div>
            </div>

            {isLoading ? (
                <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>Loading items...</div>
            ) : (
                <>
                    <ItemTable items={items} onEdit={openEditModal} onDelete={handleDeleteItem} />
                    <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
                </>
            )}

            {isModalOpen && (
                <ItemForm
                    item={editingItem}
                    onSubmit={handleSaveItem}
                    onClose={() => setIsModalOpen(false)}
                />
            )}
        </div>
    );
};

export default InventoryPage;
