import './BottomNav.css';

function BottomNav({ currentPage, setCurrentPage }) {
  const navItems = [
    { id: 'home', icon: '🏠', label: 'Home' },
    { id: 'weather', icon: '🌤️', label: 'Weather' },
    { id: 'camera', icon: '📷', label: 'Camera', isMain: true },
    { id: 'calendar', icon: '📅', label: 'Calendar' },
    { id: 'about', icon: 'ℹ️', label: 'About' },
  ];

  return (
    <nav className="bottom-nav">
      <div className="nav-items">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${currentPage === item.id ? 'active' : ''} ${item.isMain ? 'main-button' : ''}`}
            onClick={() => setCurrentPage(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}

export default BottomNav;
