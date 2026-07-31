import React, { useState } from 'react';
import './App.css';
import ProductList from './ProductList';

function App() {
  const [showProducts, setShowProducts] = useState(false);

  const appStyle = {
    backgroundImage: `url(${process.env.PUBLIC_URL}/landing-bg.jpg)`,
  };

  if (showProducts) {
    return <ProductList />;
  }

  return (
    <div className="App" style={appStyle}>
      <div className="landing-content">
        <h1 className="company-name">Paradise Nursery</h1>
        <p className="tagline">
          Bringing nature closer to your home, one plant at a time.
        </p>
        <button className="get-started-btn" onClick={() => setShowProducts(true)}>
          Get Started
        </button>
      </div>
    </div>
  );
}

export default App;