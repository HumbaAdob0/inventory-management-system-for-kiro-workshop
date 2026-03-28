import './Dashboard.css';

function InventoryList({ items, onEdit, onDelete, isAdmin }) {
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <h2>No Items Found</h2>
        <p>Start by adding items to your inventory</p>
      </div>
    );
  }

  const getStockClass = (quantity) => {
    if (quantity === 0) return 'out-of-stock';
    if (quantity < 10) return 'low-stock';
    return '';
  };

  return (
    <div className="inventory-grid">
      {items.map(item => (
        <div key={item.id} className={`inventory-item card ${getStockClass(item.quantity)}`}>
          <div>
            <div className="item-name">{item.name}</div>
            <div className="item-category">{item.category}</div>
          </div>
          <div className="item-quantity">{item.quantity} units</div>
          <div className="item-price">${item.price}</div>
          <div className="item-price">${(item.quantity * item.price).toFixed(2)}</div>
          {isAdmin && (
            <div className="item-actions">
              <button onClick={() => onEdit(item)} className="btn btn-small btn-secondary">
                Edit
              </button>
              <button onClick={() => onDelete(item.id)} className="btn btn-small btn-warning">
                Delete
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default InventoryList;
