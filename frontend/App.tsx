
import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';

const App: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeView, setActiveView] = useState('home');
  const [activeSubView, setActiveSubView] = useState<string | null>(null);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex h-screen flex-col bg-white font-sans text-gray-900">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          isSidebarOpen={isSidebarOpen} 
          activeView={activeView}
          setActiveView={setActiveView}
          activeSubView={activeSubView}
          setActiveSubView={setActiveSubView}
        />
        <main className="flex-1 overflow-y-auto p-8">
          <MainContent
            isSidebarOpen={isSidebarOpen}
            toggleSidebar={toggleSidebar}
            activeView={activeView}
            activeSubView={activeSubView}
          />
        </main>
      </div>
    </div>
  );
};

export default App;
