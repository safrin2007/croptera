import { useState } from 'react';
import TopBar from './components/TopBar';
import HomePage from './components/HomePage';
import BottomNav from './components/BottomNav';
import CameraPage from './components/CameraPage';
import About from './components/About';
import Weather from './components/Weather';
import History from './components/History';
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
        return <Weather />;
      case 'history':
        return <History />;
      case 'about':
        return <About />;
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