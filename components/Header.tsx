
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-6 py-3 bg-[#0a0a0a] border-b border-white/5">
      <div className="flex items-center gap-6">
        <button className="p-2 hover:bg-white/5 rounded-full text-white transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="w-10 h-10 bg-red-700 rounded-sm flex items-center justify-center font-black text-white text-lg italic shadow-lg shadow-red-900/20 group-hover:bg-red-600 transition-colors">IP</div>
          <div className="flex flex-col">
            <span className="font-black text-lg tracking-tighter leading-none text-white">INSIGHT PULSE</span>
            <span className="text-[8px] font-bold tracking-[0.3em] text-red-600 uppercase">Investigative Network</span>
          </div>
        </div>
      </div>

      <div className="hidden lg:flex flex-1 max-w-[600px] mx-12">
        <div className="flex w-full group">
          <div className="relative flex-1">
             <input 
              type="text" 
              placeholder="Search Intelligence Database..." 
              className="w-full bg-white/5 border border-white/10 px-5 py-2.5 rounded-l-md focus:outline-none focus:border-red-700/50 text-sm text-white transition-all placeholder:text-gray-600"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
               <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4" /></svg>
            </div>
          </div>
          <button className="bg-white/5 border border-l-0 border-white/10 px-6 py-2.5 rounded-r-md hover:bg-red-700 transition-all text-white group-hover:border-white/20">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2.5 hover:bg-white/5 rounded-md relative text-gray-400 hover:text-white transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-600 rounded-full"></span>
        </button>
        <div className="flex items-center gap-3 pl-4 border-l border-white/10">
          <div className="flex flex-col items-end hidden md:flex">
             <span className="text-[10px] font-black text-white">AGENT_SECURE</span>
             <span className="text-[8px] font-bold text-emerald-500 uppercase tracking-widest">Active session</span>
          </div>
          <img src="https://i.pravatar.cc/150?u=me" className="w-9 h-9 rounded-md border border-white/10 cursor-pointer hover:border-red-600 transition-colors" />
        </div>
      </div>
    </header>
  );
};

export default Header;
