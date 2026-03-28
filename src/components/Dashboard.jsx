import { useState, useEffect } from 'react';
import InventoryList from './InventoryList';
import InventoryForm from './InventoryForm';
import './Dashboard.css';

function Dashboard({ user, onLogout }) {
  const [inventory, setInventory] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('inventory');
    if (saved) {
      setInventory(JSON.parse(saved));
    } else {
      const initial = [
        { id: 1, name: 'Apples', category: 'Fruits', quantity: 50, price: 2.99 },
        { id: 2, name: 'Milk', category: 'Dairy', quantity: 8, price: 3.49 },
        { id: 3, name: 'Bread', category: 'Bakery', quantity: 15, price: 2.49 },
        { id: 4, name: 'Eggs', category: 'Dairy', quantity: 3, price: 4.99 },
        { id: 5, name: 'Bananas', category: 'Fruits', quantity: 0, price: 1.99 }
      ];
      setInventory(initial);
      localStorage.setItem('inventory', JSON.stringify(initial));
    }
  }, []);

  const saveInventory = (items) => {
    setInventory(items);
    localStorage.setItem('inventory', JSON.stringify(items));
  };

  const handleAdd = (item) => {
    const newItem = { ...item, id: Date.now() };
    saveInventory([...inventory, newItem]);
    setShowModal(false);
  };

  const handleEdit = (item) => {
    saveInventory(inventory.map(i => i.id === item.id ? item : i));
    setShowModal(false);
    setEditingItem(null);
  };

  const handleDelete = (id) => {
    if (confirm('Delete this item?')) {
      saveInventory(inventory.filter(i => i.id !== id));
    }
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingItem(null);
  };

  const filteredInventory = inventory.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="dashboard">
      <header className="header">
        <div className="header-title">
          <span>Grocery Inventory</span>
          <span className="role-badge">{user.role}</span>
        </div>
        <div className="header-actions">
          <span className="username">{user.username}</span>
          <button onClick={onLogout} className="btn">Logout</button>
        </div>
      </header>

      <main className="main-content">
        <div className="controls">
          <div className="search-box">
            <input
              type="text"
              className="form-input"
              placeholder="Search items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          {user.role === 'admin' && (
            <button onClick={() => setShowModal(true)} className="btn btn-primary">
              Add Item
            </button>
          )}
        </div>

        <InventoryList
          items={filteredInventory}
          onEdit={openEditModal}
          onDelete={handleDelete}
          isAdmin={user.role === 'admin'}
        />

        {showModal && (
          <div className="modal-overlay" onClick={closeModal}>
            <div className="modal-content card" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2 className="modal-title">{editingItem ? 'Edit Item' : 'Add Item'}</h2>
                <button onClick={closeModal} className="close-btn">×</button>
              </div>
              <InventoryForm
                item={editingItem}
                onSubmit={editingItem ? handleEdit : handleAdd}
                onCancel={closeModal}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default Dashboard;
