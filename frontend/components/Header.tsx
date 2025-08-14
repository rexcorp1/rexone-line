
import React from 'react';
import { SearchIcon, BellIcon, ChevronDownIcon } from '../constants';

const Header: React.FC = () => {
  return (
    <header className="flex h-16 flex-shrink-0 items-center justify-between border-b border-gray-200 bg-white px-6">
      <div className="flex items-center">
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-black text-lg font-bold text-white">
          R
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <div className="relative">
          <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <SearchIcon />
          </span>
          <input
            type="text"
            placeholder="Search or type a command (Ctrl + G)"
            className="w-80 rounded-md border border-gray-300 bg-gray-50 py-2 pl-10 pr-4 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
        <button className="rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700">
          <BellIcon />
        </button>
        <div className="flex items-center space-x-2">
           <button className="flex items-center space-x-1 text-sm font-medium text-gray-600 hover:text-gray-900">
             <span>Help</span>
             <ChevronDownIcon />
           </button>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 text-sm font-bold text-green-700">
          JD
        </div>
      </div>
    </header>
  );
};

export default Header;