import React from 'react';
import './App.css';

function App() {
  const handleGetStarted = () => {
    alert('Welcome to Paradise Nursery! Redirecting to plants...');
  };

  const appStyle = {
    backgroundImage: `url(${process.env.PUBLIC_URL}/landing-bg.jpg)`,
  };

  return (
    <div className="App" style={appStyle}>
      <div className="landing-content">
        <h1 className="company-name">Paradise Nursery</h1>
        <p className="tagline">
          Bringing nature closer to your home, one plant at a time.
        </p>
        <button className="get-started-btn" onClick={handleGetStarted}>
          Get Started
        </button>
      </div>
    </div>
  );
}

export default App;