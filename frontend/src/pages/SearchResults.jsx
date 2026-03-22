import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { searchPlayers } from '../services/api';
import Sidebar from '../components/Sidebar';
import TopNav from '../components/TopNav';

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const navigate = useNavigate();
  
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (query) {
      setLoading(true);
      searchPlayers(query).then(data => {
        setResults(data);
        setLoading(false);
      }).catch(err => {
        console.error(err);
        setLoading(false);
      });
    } else {
      setLoading(false);
    }
  }, [query]);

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
        <div className="flex items-center gap-3">
           <span className="material-symbols-outlined text-[#00f5ff] text-xl ml-4">database</span>
           <span className="font-headline font-black tracking-widest text-[#e9feff] text-xs uppercase">Omnisearch Directory</span>
        </div>
      </TopNav>

      <main className="md:ml-64 pt-24 px-4 md:px-12 pb-12 min-h-screen">
        <header className="mb-12 border-b border-[#ffffff0a] pb-8">
          <div className="flex items-center gap-3 text-[#00f5ff] font-headline text-[10px] tracking-[0.3em] uppercase mb-4">
            <span className="w-1.5 h-1.5 bg-[#00f5ff] rounded-full shadow-[0_0_8px_#00f5ff]"></span> Database Query Results
          </div>
          <h2 className="text-4xl font-headline font-black text-white tracking-tighter uppercase mb-2">
            Search: <span className="text-[#00f5ff]">"{query}"</span>
          </h2>
          <p className="text-[#849495] text-xs uppercase font-headline tracking-widest max-w-xl">
            {loading ? "SCANNING 45,000+ GLOBAL ASSETS..." : `${results.length} MATCHING SIGNATURES ISOLATED IN NEURAL MATRIX.`}
          </p>
        </header>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <span className="material-symbols-outlined animate-spin text-[#00f5ff] text-4xl drop-shadow-[0_0_15px_rgba(0,245,255,0.8)]">radar</span>
            <span className="text-[#00f5ff] font-headline font-black tracking-[0.3em] uppercase animate-pulse">Running Deep Scan...</span>
          </div>
        ) : results.length === 0 ? (
          <div className="bg-[#16181b] border border-[#ffffff0a] p-12 text-center max-w-2xl mx-auto mt-10">
             <span className="material-symbols-outlined text-[#ff5b5b] text-5xl mb-4">cancel</span>
             <h3 className="font-headline font-black text-2xl uppercase tracking-widest text-white mb-2">NO DNA MATCH FOUND</h3>
             <p className="font-body text-[#849495] text-sm">The requested signature "{query}" does not exist in the active ScoutVision matrix. Check your spelling or modify your query.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {results.map((player, idx) => (
              <div 
                key={idx}
                onClick={() => navigate(`/player/${encodeURIComponent(player.name)}`, { state: { player } })}
                className="bg-[#16181b] border border-[#ffffff0a] p-0 flex flex-col hover:-translate-y-1 hover:shadow-[0_15px_30px_rgba(0,0,0,0.8)] hover:border-[#00f5ff]/30 transition-all cursor-crosshair group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 bg-[#00f5ff]/10 border-b border-l border-[#00f5ff]/20 px-2 py-1 z-10">
                   <span className="text-[7px] font-headline font-black text-[#00f5ff] uppercase tracking-widest">ID: {10000 + idx}</span>
                </div>
                
                <div className="h-40 relative bg-[#111318] flex items-end justify-center overflow-hidden pt-4">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#16181b] via-transparent to-transparent z-10 w-full"></div>
                  <img 
                    src={player.image_url} 
                    alt={player.name}
                    onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${player.name.replace(/ /g, '+')}&background=16181b&color=00f5ff&size=256` }}
                    className="h-full object-cover grayscale mix-blend-luminosity group-hover:grayscale-0 transition-all relative z-0"
                  />
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between border-t border-[#ffffff0a]">
                  <div className="mb-4 text-center">
                    <h4 className="font-headline font-black uppercase text-lg text-white leading-tight mb-1">{player.name}</h4>
                    <p className="font-headline font-bold text-[9px] uppercase tracking-[0.2em] text-[#849495]">{player.current_club_name} / {player.position}</p>
                  </div>
                  
                  <div className="flex justify-between items-center pt-4 border-t border-[#ffffff0a]">
                    <div className="flex items-center gap-1.5">
                       <span className="material-symbols-outlined text-[12px] text-[#849495]">flag</span>
                       <span className="font-headline font-bold text-[8px] uppercase tracking-widest text-[#849495]">{player.country_of_citizenship || 'INTL'}</span>
                    </div>
                    <div className="text-right">
                       <p className="font-headline font-bold text-[8px] uppercase tracking-widest text-[#849495] mb-0.5">Valuation</p>
                       <p className="font-headline font-black text-xs text-[#00f5ff]">{formatCurrency(player.market_value_in_eur)}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
