import { useState } from 'react';
import './TopBar.css';

function TopBar() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="top-bar">
      <div className="top-bar-content">
        <div className="app-title">
          <span className="app-icon">🌾</span>
          <h1>WELCOME TO CROPTERA</h1>
        </div>
        <div className="search-container">
          <input
            type="text"
            placeholder="Search crops..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <span className="search-icon">🔍</span>
        </div>
      </div>
    </header>
  );
}

export default TopBar;
