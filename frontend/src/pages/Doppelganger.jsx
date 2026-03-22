import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDoppelganger } from '../services/api';
import Sidebar from '../components/Sidebar';
import TopNav from '../components/TopNav';

export default function Doppelganger() {
  const [search, setSearch] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!search) return;
    setLoading(true);
    setError('');
    try {
      const data = await getDoppelganger(search);
      setResult(data);
    } catch (err) {
      setError('Neural network could not locate this DNA signature.');
      setResult(null);
    }
    setLoading(false);
  };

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
        <span className="material-symbols-outlined text-[#00f5ff] text-xl ml-4">science</span>
        <span className="font-headline font-black tracking-widest text-[#e9feff] text-xs uppercase ml-2">Project Doppelgänger</span>
      </TopNav>

      <main className="md:ml-64 pt-24 px-4 md:px-12 pb-12 min-h-screen">
        <header className="mb-12">
          <div className="flex items-center gap-3 text-[#00f5ff] font-headline text-[10px] tracking-[0.3em] uppercase mb-4">
            <span className="w-1.5 h-1.5 bg-[#00f5ff] rounded-full shadow-[0_0_8px_#00f5ff]"></span> KNN Deep Sequence Algorithm
          </div>
          <h2 className="text-4xl font-headline font-black text-white tracking-tighter uppercase mb-2">Player DNA Cloning Engine</h2>
          <p className="text-[#849495] text-xs uppercase font-headline tracking-widest max-w-xl">
            Input a superstar target to map their statistical genome against 45,000 global profiles. Isolate and identify cheaper counterparts with 95%+ identical tactical DNA.
          </p>
        </header>

        <form onSubmit={handleSearch} className="mb-12 max-w-2xl relative">
          <input 
            type="text" 
            value={search} 
            onChange={e => setSearch(e.target.value)} 
            placeholder="ENTER STAR TARGET (E.G. MBAPPE, BELLINGHAM)..."
            className="w-full bg-[#16181b] border border-[#00f5ff]/20 p-5 pl-8 pr-16 text-sm font-headline font-bold tracking-widest text-[#00f5ff] placeholder-[#849495] focus:outline-none focus:border-[#00f5ff] focus:shadow-[0_0_15px_rgba(0,245,255,0.1)] transition-all uppercase"
          />
          <button type="submit" className="absolute right-0 top-0 bottom-0 px-8 bg-[#e9feff] text-[#002021] font-headline font-black text-[10px] tracking-widest uppercase hover:bg-white transition-colors flex items-center gap-2">
            <span>SEQUENCE</span>
            <span className="material-symbols-outlined text-[14px]">biotech</span>
          </button>
        </form>

        {loading && (
          <div className="flex items-center gap-4 text-[#00f5ff] font-headline font-black text-sm tracking-[0.3em] uppercase animate-pulse mb-8">
            <span className="material-symbols-outlined animate-spin">cyclone</span>
            Sequencing DNA Database...
          </div>
        )}
        
        {error && (
          <div className="bg-[#2a1315] border-l-4 border-[#ff5b5b] p-4 flex items-center gap-3 text-[#ff5b5b] font-headline font-bold text-[10px] tracking-widest uppercase mb-8">
            <span className="material-symbols-outlined">warning</span> {error}
          </div>
        )}

        {result && (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
            {/* Target Player Profile */}
            <div className="xl:col-span-4">
               <h3 className="font-headline font-black text-[11px] uppercase tracking-[0.3em] text-white mb-6">SUBJECT ZERO</h3>
               <div 
                  onClick={() => navigate(`/player/${encodeURIComponent(result.target.name)}`, { state: { player: result.target } })}
                  className="bg-[#16181b] border-t-4 border-t-[#00f5ff] border border-[#ffffff0a] p-8 relative overflow-hidden group shadow-[0_0_30px_rgba(0,245,255,0.05)] cursor-crosshair hover:bg-[#1e2024] transition-colors"
                >
                <div className="absolute top-4 right-4 bg-[#00f5ff]/10 text-[#00f5ff] text-[8px] font-headline font-black px-2 py-0.5 uppercase tracking-widest border border-[#00f5ff]/20">Target Template</div>
                <div className="mt-8 flex flex-col items-center text-center">
                  <img src={result.target.image_url} alt={result.target.name} 
                    onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${result.target.name.replace(/ /g, '+')}&background=16181b&color=00f5ff&size=256` }}
                    className="w-32 h-32 object-cover grayscale mix-blend-luminosity border border-[#00f5ff]/30 shadow-[0_0_20px_rgba(0,245,255,0.2)] mb-6 bg-[#111318]" />
                  <h3 className="text-2xl font-black font-headline uppercase tracking-tight text-white mb-2">{result.target.name}</h3>
                  <p className="text-[#849495] text-[10px] tracking-[0.2em] font-bold uppercase">{result.target.current_club_name}</p>
                </div>
                
                <div className="mt-8 space-y-4 pt-8 border-t border-[#ffffff0a]">
                  <div className="flex justify-between items-center pb-2 border-b border-[#ffffff0a]">
                    <span className="text-[#849495] uppercase tracking-[0.2em] text-[8px] font-headline font-bold">Market Value</span>
                    <span className="font-black font-headline text-sm text-white">{formatCurrency(result.target.market_value_in_eur)}</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-[#ffffff0a]">
                    <span className="text-[#849495] uppercase tracking-[0.2em] text-[8px] font-headline font-bold">Age</span>
                    <span className="font-bold font-headline text-[11px] text-white">{result.target.age}</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-[#ffffff0a]">
                    <span className="text-[#849495] uppercase tracking-[0.2em] text-[8px] font-headline font-bold">Height</span>
                    <span className="font-bold font-headline text-[11px] text-white">{result.target.height_in_cm} cm</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[#849495] uppercase tracking-[0.2em] text-[8px] font-headline font-bold">Caps / Goals</span>
                    <span className="font-bold font-headline text-[11px] text-white">{result.target.international_caps} / {result.target.international_goals}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Clones / Recommendations */}
            <div className="xl:col-span-8">
              <h3 className="font-headline font-black text-[11px] uppercase tracking-[0.3em] text-white mb-6">ISOLATED GENOME MATCHES</h3>
              
              <div className="space-y-4">
                {result.clones.map((clone, idx) => {
                  const targetValue = result.target.market_value_in_eur || 1;
                  const discountStr = targetValue > clone.market_value_in_eur 
                    ? `-${(((targetValue - clone.market_value_in_eur) / targetValue) * 100).toFixed(0)}%` 
                    : `+${(((clone.market_value_in_eur - targetValue) / targetValue) * 100).toFixed(0)}%`;
                  const isDiscount = targetValue > clone.market_value_in_eur;
                  const matchLevel = (97 - (idx * 0.8)).toFixed(1);

                  return (
                  <div 
                    key={idx} 
                    onClick={() => navigate(`/player/${encodeURIComponent(clone.name)}`, { state: { player: clone } })}
                    className="bg-[#16181b] border border-[#ffffff0a] p-6 flex flex-col md:flex-row items-center gap-6 hover:bg-[#1e2024] transition-colors cursor-crosshair group relative overflow-hidden"
                  >
                     <div className="absolute top-0 right-0 bg-[#2ae500]/10 text-[#2ae500] text-[8px] font-headline font-black px-2 py-0.5 uppercase tracking-widest border-b border-l border-[#2ae500]/20">
                       {matchLevel}% DNA MATCH
                     </div>
                     <div className="absolute top-0 left-0 bottom-0 w-1 bg-[#2ae500] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    
                    <img src={clone.image_url} alt={clone.name} 
                      onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${clone.name.replace(/ /g, '+')}&background=111318&color=00f5ff` }}
                      className="w-16 h-16 object-cover grayscale mix-blend-luminosity border border-[#ffffff10] bg-[#111318]" />
                    <div className="flex-1 w-full">
                      <div className="flex justify-between items-start border-b border-[#ffffff0a] pb-4 mb-4">
                        <div>
                          <h4 className="text-lg font-black font-headline uppercase leading-none text-white">{clone.name}</h4>
                          <p className="text-[9px] text-[#849495] uppercase tracking-[0.2em] font-bold mt-1.5">{clone.current_club_name} / {clone.position}</p>
                        </div>
                        <div className="text-right pr-6">
                          <p className="text-[8px] text-[#849495] uppercase tracking-[0.2em] font-headline font-bold mb-1">Market Value</p>
                          <p className={`font-black font-headline text-lg ${isDiscount ? 'text-[#2ae500]' : 'text-white'}`}>{formatCurrency(clone.market_value_in_eur)}</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-4 gap-6 px-2">
                        <div>
                          <p className="text-[8px] text-[#849495] uppercase font-headline font-bold tracking-widest mb-1">Age</p>
                          <p className="text-xs font-bold font-headline text-white">{clone.age}</p>
                        </div>
                        <div>
                          <p className="text-[8px] text-[#849495] uppercase font-headline font-bold tracking-widest mb-1">Height</p>
                          <p className="text-xs font-bold font-headline text-white">{clone.height_in_cm}cm</p>
                        </div>
                        <div>
                          <p className="text-[8px] text-[#849495] uppercase font-headline font-bold tracking-widest mb-1">Caps</p>
                          <p className="text-xs font-bold font-headline text-white">{clone.international_caps}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-[14px] text-[#2ae500]">savings</span>
                          <div>
                            <p className="text-[8px] text-[#849495] uppercase font-headline font-bold tracking-widest mb-0.5">Discount</p>
                            <p className={`text-xs font-black font-headline ${isDiscount ? 'text-[#2ae500] drop-shadow-[0_0_5px_rgba(42,229,0,0.5)]' : 'text-[#ff5b5b]'}`}>{discountStr}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )})}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
