import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './redux/CartSlice';
import { plantsData } from './plantsData';
import './ProductList.css';

function ProductList({ onViewCart }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [addedItems, setAddedItems] = useState({});

  const totalItemsInCart = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (plant) => {
    dispatch(addItem({ name: plant.name, price: plant.price, image: plant.image }));
    setAddedItems((prev) => ({ ...prev, [plant.id]: true }));
  };

  return (
    <div className="product-list">
      <div className="cart-header">
        <h2>Paradise Nursery - Shop Plants</h2>
       <div className="cart-icon" onClick={onViewCart} style={{ cursor: 'pointer' }}>
          🛒 Cart ({totalItemsInCart})
        </div>
      </div>

      {plantsData.map((categoryGroup) => (
        <div key={categoryGroup.category} className="category-section">
          <h3>{categoryGroup.category}</h3>
          <div className="plant-grid">
            {categoryGroup.plants.map((plant) => (
              <div key={plant.id} className="plant-card">
                <img src={plant.image} alt={plant.name} className="plant-thumbnail" />
                <h4>{plant.name}</h4>
                <p>${plant.price}</p>
                <button
                  className="add-to-cart-btn"
                  disabled={!!addedItems[plant.id]}
                  onClick={() => handleAddToCart(plant)}
                >
                  {addedItems[plant.id] ? 'Added to Cart' : 'Add to Cart'}
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;