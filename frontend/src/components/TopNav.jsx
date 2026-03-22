import React from 'react';

export default function TopNav({ children }) {
  return (
    <header className="fixed top-0 md:left-64 left-0 right-0 z-40 bg-[#16181b] flex justify-between items-center px-4 md:px-10 py-4 border-b border-[#ffffff0a]">
      <div className="flex items-center gap-6">
        <h1 className="text-xl font-black text-white uppercase tracking-widest font-headline">ScoutVision AI</h1>
        <div className="hidden md:flex items-center gap-2 bg-[#122e20] border border-[#2ae500]/20 px-3 py-1 rounded-sm">
          <span className="w-2 h-2 rounded-full bg-[#2ae500] shadow-[0_0_8px_#2ae500]"></span>
          <span className="text-[9px] font-headline font-bold text-[#2ae500] tracking-widest uppercase">AI Engine: Active</span>
        </div>
      </div>
      
      <div className="flex-1 max-w-xl mx-8 hidden lg:block">
        {children || (
          <div className="relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-sm">search</span>
            <input 
              type="text" 
              placeholder="Search player profiles..." 
              className="w-full bg-[#111318] border border-outline/10 p-2.5 pl-10 rounded-sm text-xs font-headline tracking-wide text-white placeholder-outline focus:outline-none focus:border-primary/50"
            />
          </div>
        )}
      </div>

      <div className="flex items-center gap-6 text-[#849495]">
        <span className="material-symbols-outlined cursor-pointer hover:text-white transition-colors">notifications</span>
        <span className="material-symbols-outlined cursor-pointer hover:text-white transition-colors">settings</span>
        <img src="https://ui-avatars.com/api/?name=Scout&background=0D8ABC&color=fff" alt="User" className="w-8 h-8 rounded-full border-2 border-[#849495]" />
      </div>
    </header>
  );
}
