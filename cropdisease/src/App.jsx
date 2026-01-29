import { useState } from 'react';
import TopBar from './components/TopBar';
import HomePage from './components/HomePage';
import BottomNav from './components/BottomNav';
import CameraPage from './components/CameraPage';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <HomePage />;
      case 'camera':
        return <CameraPage />;
      case 'weather':
        return <div className="page-placeholder">🌤️ Weather - Coming Soon</div>;
      case 'calendar':
        return <div className="page-placeholder">📅 Calendar - Coming Soon</div>;
      case 'about':
        return <div className="page-placeholder">ℹ️ About - Coming Soon</div>;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="App">
      <TopBar />
      <main className="main-content">
        {renderPage()}
      </main>
      <BottomNav currentPage={currentPage} setCurrentPage={setCurrentPage} />
    </div>
  );
}

export default App;