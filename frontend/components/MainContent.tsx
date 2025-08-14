import React, { useState } from 'react';
import { MenuIcon, ChevronDoubleLeftIcon, ChevronDoubleRightIcon, SIDEBAR_ITEMS } from '../constants';
import HomeDashboard from './HomeDashboard';
import SalesClientsView from './SalesClientsView';
import OperationsDocsView from './OperationsDocsView';
import FinanceAccountingView from './FinanceAccountingView';
import VendorsPartnersView from './VendorsPartnersView';
import HRView from './HRView';
import SystemSettingsView from './SystemSettingsView';

interface MainContentProps {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  activeView: string;
  activeSubView: string | null;
}

const MainContent: React.FC<MainContentProps> = ({ isSidebarOpen, toggleSidebar, activeView, activeSubView }) => {
  const [isHovered, setIsHovered] = useState(false);

  const getPageTitle = () => {
    const mainItem = SIDEBAR_ITEMS.find(item => item.id === activeView);
    if (!mainItem) return "Dashboard";

    if (activeSubView && mainItem.subItems) {
        const subItem = mainItem.subItems.find(sub => sub.id === activeSubView);
        if (subItem) return subItem.label;
    }
    
    // For module dashboards triggered by clicking the parent
    if (activeSubView === 'dashboard') {
        return mainItem.label;
    }

    return mainItem.label;
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <button
          className="rounded p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-800"
          onClick={toggleSidebar}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          aria-label={isSidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
        >
          {isHovered ? (
            isSidebarOpen ? (
              <ChevronDoubleLeftIcon className="h-5 w-5" />
            ) : (
              <ChevronDoubleRightIcon className="h-5 w-5" />
            )
          ) : (
            <MenuIcon className="h-5 w-5" />
          )}
        </button>
        <h1 className="text-2xl font-bold text-gray-800">{getPageTitle()}</h1>
      </div>

      {activeView === 'home' && <HomeDashboard />}
      {activeView === 'sales-clients' && <SalesClientsView activeSubView={activeSubView} />}
      {activeView === 'operations-docs' && <OperationsDocsView activeSubView={activeSubView} />}
      {activeView === 'finance-accounting' && <FinanceAccountingView activeSubView={activeSubView} />}
      {activeView === 'vendors-partners' && <VendorsPartnersView activeSubView={activeSubView} />}
      {activeView === 'hr' && <HRView activeSubView={activeSubView} />}
      {activeView === 'system-settings' && <SystemSettingsView />}

    </div>
  );
};

export default MainContent;