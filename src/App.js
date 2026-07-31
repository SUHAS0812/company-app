import React, { useState } from 'react';
import './App.css';
import ProductList from './ProductList';
import CartItem from './CartItem';

function App() {
  const [view, setView] = useState('landing'); // 'landing' | 'products' | 'cart'

  const appStyle = {
    backgroundImage: `url(${process.env.PUBLIC_URL}/landing-bg.jpg)`,
  };

  if (view === 'products') {
    return <ProductList onViewCart={() => setView('cart')} />;
  }

  if (view === 'cart') {
    return <CartItem onContinueShopping={() => setView('products')} />;
  }

 return (
    <div className="background-image" style={appStyle}>
      <div className="landing-content">
        <h1 className="company-name">Paradise Nursery</h1>
        <p className="tagline">
          Bringing nature closer to your home, one plant at a time.
        </p>
        <button className="get-started-btn" onClick={() => setView('products')}>
          Get Started
        </button>
      </div>
    </div>
  );
}

export default App;