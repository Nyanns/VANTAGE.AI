import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMoneyballGems } from '../services/api';
import Sidebar from '../components/Sidebar';
import TopNav from '../components/TopNav';

export default function Intelligence() {
  const [gems, setGems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('list');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 14;
  const navigate = useNavigate();

  useEffect(() => {
    getMoneyballGems().then(data => {
      setGems(data);
      setLoading(false);
    });
  }, []);

  const formatCurrency = (val) => {
    if (!val) return '€0';
    if (val >= 1000000) return `€${(val / 1000000).toFixed(1)}M`;
    if (val >= 1000) return `€${(val / 1000).toFixed(1)}K`;
    return `€${val}`;
  };

  return (
    <div className="bg-[#111318] text-white font-body min-h-screen">
      <Sidebar />
      <TopNav>
        <span className="material-symbols-outlined text-[#00f5ff] text-xl ml-4">radar</span>
        <span className="font-headline font-black tracking-widest text-[#e9feff] text-xs uppercase ml-2">Moneyball Analytics Terminal</span>
      </TopNav>

      <main className="md:ml-64 pt-24 px-4 md:px-12 pb-12 min-h-screen flex items-start gap-8 relative">
        {/* Left Sidebar: Engine Filters */}
        <aside className="w-80 flex-shrink-0 bg-[#16181b] border border-[#ffffff0a] flex flex-col sticky top-28 h-[calc(100vh-8rem)] overflow-y-auto no-scrollbar">
          <div className="p-6 border-b border-[#ffffff0a] flex justify-between items-center bg-[#1a1c20]">
            <h3 className="font-headline font-black text-white text-xs tracking-[0.2em] uppercase">Engine Filters</h3>
            <span className="material-symbols-outlined text-[#849495] text-sm">tune</span>
          </div>

          <div className="p-6 relative">
            <div className="space-y-8">
              {/* Market Value Gap */}
              <div>
                <div className="flex justify-between mb-4">
                  <span className="text-[9px] font-headline font-bold text-[#849495] uppercase tracking-widest">Market Value Gap (%)</span>
                  <span className="text-[10px] font-headline font-black text-[#2ae500]">+25% MIN</span>
                </div>
                <div className="relative h-1 bg-[#282a2e] rounded-full">
                  <div className="absolute left-[20%] right-0 h-full bg-[#00f5ff] shadow-[0_0_10px_#00f5ff]"></div>
                  <div className="absolute left-[20%] top-1/2 -translate-y-1/2 w-2 h-4 bg-white shadow-md cursor-pointer"></div>
                </div>
              </div>

              {/* Confidence Score */}
              <div>
                <span className="text-[9px] font-headline font-bold text-[#849495] uppercase tracking-widest block mb-4">AI Confidence Score</span>
                <div className="flex items-center justify-between bg-[#111318] border border-[#ffffff0a] p-3">
                  <span className="material-symbols-outlined text-[#849495] cursor-pointer text-sm">remove</span>
                  <span className="font-headline font-bold text-lg">85%</span>
                  <span className="material-symbols-outlined text-[#849495] cursor-pointer text-sm">add</span>
                </div>
              </div>

              {/* Lethality Rating */}
              <div>
                <span className="text-[9px] font-headline font-bold text-[#849495] uppercase tracking-widest block mb-4">Lethality Rating</span>
                <div className="bg-[#111318] border border-[#ffffff0a] p-3 flex justify-between items-center cursor-pointer">
                  <span className="text-[10px] font-headline font-bold uppercase tracking-wider">Tier 1: Apex</span>
                  <span className="material-symbols-outlined text-[#849495] text-sm">keyboard_arrow_down</span>
                </div>
              </div>

              {/* League Tier */}
              <div>
                <span className="text-[9px] font-headline font-bold text-[#849495] uppercase tracking-widest block mb-4">League Tier</span>
                <div className="grid grid-cols-2 gap-2">
                  <button className="bg-[#1e2024] border border-[#00f5ff]/40 text-white text-[9px] font-headline font-bold uppercase tracking-widest py-3">Top 5</button>
                  <button className="bg-transparent border border-[#00f5ff]/40 text-[#00f5ff] text-[9px] font-headline font-bold uppercase tracking-widest py-3 hover:bg-[#1e2024]">Secondary</button>
                  <button className="bg-[#1e2024] border border-[#ffffff0a] text-[#849495] hover:text-white text-[9px] font-headline font-bold uppercase tracking-widest py-3">Nordic</button>
                  <button className="bg-transparent border border-[#00f5ff]/40 text-[#00f5ff] text-[9px] font-headline font-bold uppercase tracking-widest py-3 hover:bg-[#1e2024]">Latam</button>
                </div>
              </div>

              {/* Age Range */}
              <div>
                <div className="flex justify-between mb-4">
                  <span className="text-[9px] font-headline font-bold text-[#849495] uppercase tracking-widest">Age Range</span>
                  <span className="text-[10px] font-headline font-bold text-[#00f5ff] tracking-widest">17 – 23</span>
                </div>
                <div className="relative h-1 bg-[#282a2e] rounded-full">
                  <div className="absolute left-[10%] right-[60%] h-full bg-[#00f5ff]"></div>
                  <div className="absolute left-[10%] top-1/2 -translate-y-1/2 w-1.5 h-3 bg-white"></div>
                  <div className="absolute right-[60%] top-1/2 -translate-y-1/2 w-1.5 h-3 bg-white"></div>
                </div>
              </div>

              <button className="w-full py-4 mt-4 bg-gradient-to-r from-[#63f7ff] to-[#00f5ff] text-[#002021] font-headline font-black text-xs tracking-[0.2em] uppercase rounded-sm hover:shadow-[0_0_20px_rgba(0,245,255,0.4)] transition-all">
                INITIALIZE SCAN
              </button>
            </div>
          </div>

          <div className="mt-6 border-l-2 border-[#16181b] pl-6 relative">
            <span className="material-symbols-outlined absolute -left-3 top-0 text-[#2a2c30] text-xl">trending_up</span>
            <div className="mb-4">
              <span className="text-[9px] font-headline font-bold text-[#2ae500] uppercase tracking-[0.2em]">Market Anomalies</span>
            </div>
            <div className="bg-[#16181b] p-4 text-[10px] font-body text-[#849495] leading-relaxed mb-3">
              Scandinavian leagues showing <span className="text-[#2ae500]">+22% alpha</span> in 19yo wingers compared to UEFA average.
            </div>
            <div className="bg-[#16181b] p-4 text-[10px] font-body text-[#849495] leading-relaxed border-l-[3px] border-[#00f5ff]">
              Eredivisie CDM export pricing down <span className="text-[#00f5ff] font-bold">14.2%</span> due to oversaturation.
            </div>
          </div>
        </aside>

        {/* MAIN RESULTS AREA */}
        <div className="flex-1 min-w-0">
          {/* Header & Controls */}
          <div className="flex justify-between items-end mb-8 border-b border-[#ffffff0a] pb-6">
             <div>
               <h2 className="text-3xl font-headline font-black uppercase text-white tracking-tight mb-2">Hidden Gems</h2>
               <p className="text-[10px] uppercase font-headline font-bold tracking-widest text-[#849495]">{gems.length} Candidates matching Alpha parameters</p>
             </div>
             <div className="flex items-center gap-6">
               <div className="flex gap-2 text-[#849495]">
                 <span onClick={() => setViewMode('grid')} className={`material-symbols-outlined cursor-pointer hover:text-white transition-colors ${viewMode === 'grid' ? 'text-[#00f5ff] drop-shadow-[0_0_8px_rgba(0,245,255,0.8)]' : ''}`}>grid_view</span>
                 <span onClick={() => setViewMode('list')} className={`material-symbols-outlined cursor-pointer hover:text-white transition-colors ${viewMode === 'list' ? 'text-[#00f5ff] drop-shadow-[0_0_8px_rgba(0,245,255,0.8)]' : ''}`}>view_list</span>
               </div>
               <button className="flex items-center gap-2 bg-[#e9feff] text-[#002021] font-headline font-black text-[9px] uppercase tracking-widest px-6 py-2.5 hover:bg-white transition-colors">
                 <span>Export Data</span>
                 <span className="material-symbols-outlined text-[14px]">download</span>
               </button>
             </div>
          </div>

          {/* Player Result List */}
          <div className={`w-full ${viewMode === 'grid' ? 'grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-6' : 'flex flex-col space-y-4'}`}>
            {loading ? (
              <div className="text-primary animate-pulse font-headline tracking-widest text-center py-20">SCANNING MARKETS...</div>
            ) : gems.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage).map((gem, idx) => {
              const gapPct = gem.market_value_in_eur ? (((gem.predicted_value - gem.market_value_in_eur) / gem.market_value_in_eur) * 100).toFixed(0) : "N/A";
              return (
              <div 
                 key={idx} 
                 onClick={() => navigate(`/player/${encodeURIComponent(gem.name)}`, { state: { player: gem } })}
                 className={`bg-[#16181b] border border-[#ffffff0a] ${viewMode === 'list' ? 'flex items-stretch border-t hover:shadow-2xl' : 'flex flex-col hover:shadow-2xl'} transition-all cursor-crosshair group relative overflow-hidden`}
              >
                <div className={`${viewMode === 'list' ? 'w-40' : 'w-full h-56'} relative flex-shrink-0`}>
                  <img src={gem.image_url} alt={gem.name} 
                    onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${gem.name.replace(/ /g, '+')}&background=16181b&color=00f5ff` }}
                    className="w-full h-full object-contain grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all bg-[#111318]" />
                  <div className="absolute bottom-2 left-2 bg-white text-[#111318] text-[8px] font-black px-1.5 py-0.5 tracking-wider">ID: SV-{((currentPage-1)*itemsPerPage) + idx + 1}</div>
                </div>

                <div className={`p-6 flex flex-col justify-between ${viewMode === 'list' ? 'flex-1' : 'h-full gap-6'}`}>
                  <div className="flex items-center gap-6">
                    <h3 className="text-2xl font-black font-headline uppercase leading-none min-w-[200px]">{gem.name}</h3>
                    <div className="text-[8px] leading-tight text-[#849495] uppercase tracking-widest border-l border-[#ffffff10] pl-6">
                      <p className="font-bold text-white tracking-widest mb-0.5">{gem.position || "POSITION"}</p>
                      <p>| {gem.age} YRS</p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-[14px]">flag</span>
                    <p className="text-xs font-headline tracking-widest text-[#849495]">{gem.current_club_name} (Pro League)</p>
                  </div>
                </div>

                <div className={`${viewMode === 'list' ? 'flex gap-16 items-center px-10 border-l border-[#ffffff0a]' : 'flex justify-between items-center px-6 pt-4 border-t border-[#ffffff0a] mt-4'} w-full`}>
                  <div>
                    <label className="text-[8px] font-headline font-bold text-[#849495] uppercase tracking-widest block mb-1">Current MV</label>
                    <p className="text-lg font-headline font-bold text-white">{formatCurrency(gem.market_value_in_eur)}</p>
                  </div>
                  <div>
                    <label className="text-[8px] font-headline font-black text-[#00f5ff] uppercase tracking-widest block mb-1">Predicted MV</label>
                    <p className="text-xl font-headline font-black text-white">{formatCurrency(gem.predicted_value)}</p>
                  </div>
                  <div>
                    <label className="text-[8px] font-headline font-bold text-[#2ae500] uppercase tracking-widest block mb-1">Value Gap</label>
                    <p className="text-lg font-headline font-black text-[#2ae500] flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm font-bold">trending_up</span>
                      +{gapPct}%
                    </p>
                  </div>
                  {viewMode === 'list' && (
                    <div className="w-16 hidden 2xl:block">
                       <label className="text-[8px] font-headline font-bold text-[#849495] uppercase tracking-widest block mb-1">AI Conf</label>
                       <div className="bg-[#111318] border border-[#ffffff10] text-[10px] font-bold text-white p-1 text-center font-headline">94.2%</div>
                    </div>
                  )}
                </div>
              </div>
            )})}
          </div>

          <div className="mt-8 flex justify-between items-center border-t border-[#ffffff0a] pt-6">
            <p className="text-[9px] font-headline font-bold text-[#849495] tracking-[0.2em] uppercase">
              Showing {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, gems.length)} of {gems.length} Candidates
            </p>
            <div className="flex gap-2">
              <button 
                onClick={() => {setCurrentPage(currentPage - 1); window.scrollTo({top: 0, behavior: 'smooth'});}}
                disabled={currentPage === 1}
                className="px-6 py-2 border border-[#ffffff10] text-[#849495] text-[10px] font-headline font-bold tracking-widest uppercase hover:bg-[#ffffff10] disabled:opacity-30 disabled:cursor-not-allowed">
                Prev
              </button>
              <button 
                onClick={() => {setCurrentPage(currentPage + 1); window.scrollTo({top: 0, behavior: 'smooth'});}}
                disabled={currentPage === Math.ceil(gems.length / itemsPerPage)}
                className="px-6 py-2 border border-white text-white text-[10px] font-headline font-bold tracking-widest uppercase hover:bg-white hover:text-[#111318] transition-colors disabled:opacity-30 disabled:cursor-not-allowed">
                Next Page
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
