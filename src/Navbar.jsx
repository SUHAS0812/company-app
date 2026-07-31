import React from 'react';

function Navbar({ totalItemsInCart, onViewCart }) {
  return (
    <nav className="navbar">
      <div className="navbar-brand">🌱 Paradise Nursery</div>
      <div className="navbar-cart" onClick={onViewCart} style={{ cursor: 'pointer' }}>
        🛒 Cart ({totalItemsInCart})
      </div>
    </nav>
  );
}

export default Navbar;