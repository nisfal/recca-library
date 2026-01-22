
import React, { useState, useEffect } from 'react';
import { TabType } from './types';
import Navigation from './components/Navigation';
import HomeScreen from './screens/HomeScreen';
import ExploreScreen from './screens/ExploreScreen';
import LibraryScreen from './screens/LibraryScreen';
import ProfileScreen from './screens/ProfileScreen';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  // Sync dark mode class with state
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomeScreen />;
      case 'explore':
        return <ExploreScreen />;
      case 'library':
        return <LibraryScreen />;
      case 'profile':
        return <ProfileScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white pb-24 max-w-lg mx-auto shadow-2xl relative overflow-x-hidden min-h-[100dvh]">
      {/* Dynamic Content */}
      <main className="transition-opacity duration-300">
        {renderContent()}
      </main>

      {/* Persistent Navigation */}
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Secret Dev Dark Mode Toggle (Optional - usually in profile but good for testing) */}
      <button 
        onClick={() => setIsDarkMode(!isDarkMode)}
        className="fixed top-4 right-4 z-50 opacity-0 hover:opacity-100 transition-opacity bg-white dark:bg-slate-800 p-2 rounded-full shadow-md"
      >
        <span className="material-symbols-outlined">{isDarkMode ? 'light_mode' : 'dark_mode'}</span>
      </button>
    </div>
  );
};

export default App;
