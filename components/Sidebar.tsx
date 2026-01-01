
import React from 'react';
import { NavigationTab } from '../types';

interface SidebarProps {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const items = [
    { name: NavigationTab.Home, icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
        <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
      </svg>
    )},
    { name: NavigationTab.Shorts, icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
      </svg>
    )},
    { name: NavigationTab.Subscriptions, icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
        <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
      </svg>
    )},
    { name: NavigationTab.Library, icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
      </svg>
    )}
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 p-2 bg-[#0f0f0f] h-[calc(100vh-56px)] overflow-y-auto">
      <div className="space-y-1">
        {items.map((item) => (
          <button
            key={item.name}
            onClick={() => setActiveTab(item.name)}
            className={`flex items-center gap-5 w-full px-3 py-2.5 rounded-xl transition-colors ${
              activeTab === item.name ? 'bg-[#272727]' : 'hover:bg-[#272727]'
            }`}
          >
            {item.icon}
            <span className="text-sm font-medium">{item.name}</span>
          </button>
        ))}
      </div>
      
      <hr className="my-4 border-[#303030]" />
      
      <div className="px-3 mb-2">
        <h3 className="text-sm font-bold text-gray-400">Subscriptions</h3>
      </div>
      <div className="space-y-1">
        <div className="flex items-center gap-4 px-3 py-2 hover:bg-[#272727] rounded-xl cursor-pointer">
          <img src="https://picsum.photos/seed/p1/32/32" className="w-6 h-6 rounded-full" />
          <span className="text-sm">World Today</span>
        </div>
        <div className="flex items-center gap-4 px-3 py-2 hover:bg-[#272727] rounded-xl cursor-pointer">
          <img src="https://picsum.photos/seed/p2/32/32" className="w-6 h-6 rounded-full" />
          <span className="text-sm">Tech Insiders</span>
        </div>
        <div className="flex items-center gap-4 px-3 py-2 hover:bg-[#272727] rounded-xl cursor-pointer">
          <img src="https://picsum.photos/seed/p3/32/32" className="w-6 h-6 rounded-full" />
          <span className="text-sm">Documentary Lab</span>
        </div>
      </div>

      <div className="mt-auto px-3 py-4 text-[12px] text-gray-500 font-medium">
        <p>About Press Copyright</p>
        <p>Contact us Creators</p>
        <p>Advertise Developers</p>
        <p className="mt-4">© 2024 Insight Pulse LLC</p>
      </div>
    </aside>
  );
};

export default Sidebar;
