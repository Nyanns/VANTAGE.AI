import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Sidebar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <aside className="hidden md:flex flex-col h-screen w-64 left-0 top-0 fixed bg-[#16181b] py-8 z-50 border-r border-[#ffffff0a]">
      <div className="px-6 mb-12">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 relative flex items-center justify-center">
             <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full filter drop-shadow-[0_0_10px_rgba(0,245,255,0.6)]">
               <polygon points="10,20 50,90 90,20 70,20 50,60 30,20" fill="#00f5ff" />
               <polygon points="30,20 50,60 70,20" fill="transparent" stroke="#00f5ff" strokeWidth="2" strokeOpacity="0.5"/>
               <circle cx="50" cy="90" r="4" fill="#fff" />
             </svg>
          </div>
          <div>
            <h2 className="font-headline text-[#e9feff] font-black leading-none tracking-tight text-2xl">VANTAGE</h2>
            <p className="text-[8px] text-[#00f5ff] uppercase tracking-[0.3em] font-bold font-headline mt-1 tracking-widest">Powered by V-CORE</p>
          </div>
        </div>
        <button className="w-full py-3 px-4 bg-[#00f5ff] hover:bg-[#63f7ff] text-[#002021] font-headline font-black text-[11px] tracking-widest uppercase flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_0_15px_rgba(0,245,255,0.2)]">
          <span className="material-symbols-outlined text-sm font-bold">add</span>
          New Analysis
        </button>
      </div>
      <nav className="flex-1 flex flex-col gap-2 relative">
        <Link 
          to="/" 
          className={`flex items-center gap-4 px-8 py-3.5 text-[12px] font-['Space_Grotesk'] tracking-wider transition-all relative ${isActive('/') ? 'text-[#00F5FF] font-bold bg-[#111318]' : 'text-[#849495] hover:text-white'}`}
        >
          {isActive('/') && <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#00f5ff] shadow-[0_0_10px_#00f5ff]"></div>}
          <span className="material-symbols-outlined text-lg">grid_view</span>
          Dashboard
        </Link>
        <Link 
          to="/intelligence" 
          className={`flex items-center gap-4 px-8 py-3.5 text-[12px] font-['Space_Grotesk'] tracking-wider transition-all relative ${isActive('/intelligence') ? 'text-[#00F5FF] font-bold bg-[#111318]' : 'text-[#849495] hover:text-white'}`}
        >
          {isActive('/intelligence') && <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#00f5ff] shadow-[0_0_10px_#00f5ff]"></div>}
          <span className="material-symbols-outlined text-lg">monitoring</span>
          Intelligence Hub
        </Link>
        <Link 
          to="/predictor" 
          className={`flex items-center gap-4 px-8 py-3.5 text-[12px] font-['Space_Grotesk'] tracking-wider transition-all relative ${isActive('/predictor') ? 'text-[#00F5FF] font-bold bg-[#111318]' : 'text-[#849495] hover:text-white'}`}
        >
          {isActive('/predictor') && <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#00f5ff] shadow-[0_0_10px_#00f5ff]"></div>}
          <span className="material-symbols-outlined text-lg">trending_up</span>
          Market Predictor
        </Link>
        <Link 
          to="/doppelganger" 
          className={`flex items-center gap-4 px-8 py-3.5 text-[12px] font-['Space_Grotesk'] tracking-wider transition-all relative ${isActive('/doppelganger') ? 'text-[#00F5FF] font-bold bg-[#111318]' : 'text-[#849495] hover:text-white'}`}
        >
          {isActive('/doppelganger') && <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#00f5ff] shadow-[0_0_10px_#00f5ff]"></div>}
          <span className="material-symbols-outlined text-lg">science</span>
          Player Radar
        </Link>
        <Link 
          to="/support" 
          className="flex items-center gap-4 px-8 py-3 text-[10px] uppercase font-['Space_Grotesk'] font-bold tracking-[0.2em] text-[#849495] hover:text-white transition-colors"
        >
          <span className="material-symbols-outlined text-[16px]">help</span>
          Support
        </Link>
        <Link 
          to="#" 
          className="flex items-center gap-4 px-8 py-3 text-[10px] uppercase font-['Space_Grotesk'] font-bold tracking-[0.2em] text-[#849495] hover:text-white transition-colors"
        >
          <span className="material-symbols-outlined text-[16px]">logout</span>
          Logout
        </Link>
      </nav>
      <div className="mt-auto px-8 w-full">
        <div className="flex items-center gap-4 text-[#849495] text-[11px] font-headline uppercase tracking-widest hover:text-white transition-colors cursor-pointer">
          <span className="material-symbols-outlined">help</span>
          Help Center
        </div>
      </div>
    </aside>
  );
}
