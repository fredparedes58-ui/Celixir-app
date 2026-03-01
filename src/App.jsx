import { useState } from 'react'
import './App.css'
import './index.css'

// Components
import BottomNav from './components/BottomNav'
import LuminousBackground from './components/LuminousBackground'
import CustomCursor from './components/CustomCursor'

// Views
import Home from './views/Home'
import Academy from './views/Academy'
import Lessons from './views/Lessons'
import Connect from './views/Connect'
import Portfolio from './views/Portfolio'
import Services from './views/Services'
import Contact from './views/Contact'
import Brands from './views/Brands'

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleTabChange = (tab) => {
    setIsTransitioning(true); // Start transition immediately
    setActiveTab(tab);
    setTimeout(() => {
      setIsTransitioning(false); // End transition after duration
    }, 300);
  };

  const renderView = () => {
    switch (activeTab) {
      case 'home': return <Home onTabChange={handleTabChange} />;
      case 'academy': return <Academy onTabChange={handleTabChange} />;
      case 'lessons': return <Lessons onTabChange={handleTabChange} />;
      case 'connect': return <Connect onTabChange={handleTabChange} />;
      case 'portfolio': return <Portfolio onTabChange={handleTabChange} />;
      case 'services': return <Services onTabChange={handleTabChange} />;
      case 'brands': return <Brands onTabChange={handleTabChange} />;
      case 'contact': return <Contact onTabChange={handleTabChange} />;
      default: return <Home onTabChange={handleTabChange} />;
    }
  };

  return (
    <>
      <CustomCursor />
      <LuminousBackground />
      <div className="app-container">
        <main className={`main-content ${isTransitioning ? 'fade-out' : 'fade-in'}`}>
          {renderView()}
        </main>
        <BottomNav activeTab={activeTab} setActiveTab={handleTabChange} />
      </div>
    </>
  )
}

export default App;
