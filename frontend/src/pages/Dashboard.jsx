import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getMoneyballGems, searchPlayers } from '../services/api';
import Sidebar from '../components/Sidebar';
import TopNav from '../components/TopNav';

const TacticalDiamond = ({ score, color, label, subtitle }) => (
  <div className="bg-[#16181b] border border-[#ffffff0a] p-8 flex flex-col items-center">
    <p className="text-[10px] font-headline font-bold text-white uppercase tracking-[0.2em] mb-8">{label}</p>
    <div className="relative w-32 h-32 flex items-center justify-center mb-6">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
        <polygon points="50,5 95,50 50,95 5,50" fill="transparent" stroke={color} strokeWidth="1" strokeOpacity="0.2"/>
        <polygon points="50,15 85,50 50,85 15,50" fill="transparent" stroke={color} strokeWidth="3"/>
      </svg>
      <span className="relative z-10 text-4xl font-headline font-black text-white">{score}</span>
    </div>
    <p className="text-[8px] font-headline text-[#849495] uppercase tracking-widest">{subtitle}</p>
  </div>
);

export default function Dashboard() {
  const [gems, setGems] = useState([]);
  const [search, setSearch] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [activeLeague, setActiveLeague] = useState('All Top 5');
  const navigate = useNavigate();

  useEffect(() => {
    getMoneyballGems().then(setGems).catch(console.error);
  }, []);

  useEffect(() => {
    if (!search.trim()) {
      setSearchResults([]);
      return;
    }
    const delayDebounceFn = setTimeout(async () => {
      setIsSearching(true);
      try {
        const results = await searchPlayers(search);
        setSearchResults(results.slice(0, 6)); // Top 6 hits
      } catch (err) {
        console.error(err);
      }
      setIsSearching(false);
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [search]);

  const formatCurrency = (val) => {
    if (!val) return '€0';
    if (val >= 1000000) return `€${(val / 1000000).toFixed(1)}M`;
    return `€${val}`;
  };

  return (
    <div className="bg-[#111318] text-white font-body min-h-screen">
      <Sidebar />
      <TopNav>
        <div className="relative w-full z-50">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#00f5ff] text-sm">search</span>
          <input 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#16181b] border border-[#00f5ff]/20 p-3.5 pl-12 rounded-sm text-[11px] font-headline font-bold tracking-widest text-[#00f5ff] placeholder-[#849495] focus:outline-none focus:border-[#00f5ff] focus:shadow-[0_0_15px_rgba(0,245,255,0.1)] transition-all uppercase" 
            placeholder="EXECUTE GLOBAL INTEL SEARCH..." 
            type="text"
          />
          <button className="absolute right-0 top-0 bottom-0 px-8 bg-[#e9feff] text-[#002021] font-headline font-black text-[10px] tracking-widest uppercase hover:bg-white transition-colors">
            {isSearching ? <span className="material-symbols-outlined animate-spin text-[16px]">cyclone</span> : "Analyze"}
          </button>

          {/* Omnisearch Live Dropdown Modal */}
          {search.trim().length > 0 && (
            <div className="absolute top-full left-0 w-full mt-2 bg-[#16181b] border border-[#00f5ff]/30 shadow-[0_20px_50px_rgba(0,0,0,0.8)] rounded-sm overflow-hidden flex flex-col">
              {isSearching ? (
                 <div className="p-6 text-center border-b border-[#00f5ff]/20">
                    <span className="material-symbols-outlined animate-spin text-[#00f5ff] text-2xl mb-2 drop-shadow-[0_0_8px_rgba(0,245,255,0.8)]">radar</span>
                    <p className="font-headline font-black text-[#00f5ff] text-[9px] uppercase tracking-[0.3em]">Querying Active Database...</p>
                 </div>
              ) : searchResults.length > 0 ? (
                 <>
                   <div className="bg-[#111318] p-3 border-b border-[#ffffff0a] flex justify-between items-center">
                     <span className="text-[8px] font-headline font-black text-[#849495] uppercase tracking-[0.2em]">{searchResults.length} ASSETS IDENTIFIED</span>
                     <span className="w-1.5 h-1.5 bg-[#2ae500] rounded-full shadow-[0_0_8px_#2ae500]"></span>
                   </div>
                   {searchResults.map((p, idx) => (
                     <div 
                       key={idx} 
                       onClick={() => {
                          setSearch('');
                          navigate(`/player/${encodeURIComponent(p.name)}`, { state: { player: p } });
                       }}
                       className="flex items-center gap-4 p-4 border-b border-[#ffffff0a] hover:bg-[#1e2024] cursor-crosshair transition-colors group relative"
                     >
                       <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#00f5ff] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                       <img src={p.image_url} alt={p.name} 
                         onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${p.name.replace(/ /g, '+')}&background=111318&color=00f5ff` }}
                         className="w-10 h-10 rounded-sm object-cover grayscale mix-blend-luminosity border border-[#ffffff1a]" 
                       />
                       <div className="flex-1">
                          <p className="font-headline font-black text-white text-xs uppercase tracking-widest">{p.name}</p>
                          <p className="font-headline font-bold text-[8px] text-[#849495] uppercase tracking-[0.2em] mt-0.5">{p.current_club_name} / {p.position}</p>
                       </div>
                       <div className="text-right">
                          <p className="font-headline font-bold text-[8px] text-[#849495] uppercase tracking-widest mb-0.5">Value</p>
                          <p className="font-headline font-black text-[#00f5ff] text-xs">{formatCurrency(p.market_value_in_eur)}</p>
                       </div>
                     </div>
                   ))}
                   <div 
                     onClick={() => navigate(`/search?q=${encodeURIComponent(search.trim())}`)}
                     className="bg-[#1e2024] p-3 text-center cursor-pointer hover:bg-white hover:text-[#002021] text-[#849495] transition-all group"
                   >
                     <p className="font-headline font-bold text-[9px] uppercase tracking-[0.3em] group-hover:font-black">View All Results</p>
                   </div>
                 </>
              ) : (
                 <div className="p-6 text-center">
                    <span className="material-symbols-outlined text-[#ff5b5b] text-xl mb-2">error</span>
                    <p className="font-headline font-black text-[#ff5b5b] text-[9px] uppercase tracking-[0.3em]">No Assets Found</p>
                 </div>
              )}
            </div>
          )}
        </div>
      </TopNav>

      <main className="md:ml-64 pt-28 px-4 md:px-12 pb-12 min-h-screen">
        <header className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-[40px] leading-tight font-headline font-black tracking-tight text-white uppercase mb-2">Market Intel <span className="text-[#00f5ff]">Terminal</span></h2>
            <p className="text-[14px] text-[#849495] max-w-2xl font-body leading-relaxed">
              Deep-learning neural analysis of 45,000+ active profiles. Predictive valuation based on tactical fit and performance trajectory.
            </p>
          </div>
          <div className="flex gap-16 text-right">
            <div>
              <p className="text-[10px] font-headline font-bold text-[#849495] uppercase tracking-widest mb-1">Active Queries</p>
              <p className="text-3xl font-headline font-black text-white">1,204</p>
            </div>
            <div>
               <p className="text-[10px] font-headline font-bold text-[#849495] uppercase tracking-widest mb-1">Engine Load</p>
               <p className="text-3xl font-headline font-black text-[#2ae500]">OPTIMAL</p>
            </div>
          </div>
        </header>

        <section className="mb-12">
          <h3 className="font-headline font-bold text-[11px] tracking-[0.2em] uppercase flex items-center gap-3 mb-6">
            <span className="w-1 h-5 bg-[#00f5ff]"></span>
            Top 3 Hidden Gems <span className="text-[#849495] font-normal ml-2 tracking-widest">/ HIGH VALUE GAP</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {gems.slice(0, 3).map((gem, idx) => {
              const metrics = [
                { name: "LETHALITY SCORE", val: 88.4, color: "bg-[#00f5ff]" },
                { name: "DEFENSIVE IQ", val: 91.2, color: "bg-[#00f5ff]" },
                { name: "PACE RATING", val: 94.8, color: "bg-[#00f5ff]" }
              ];
              const m = metrics[idx % 3];
              return (
              <div key={idx} onClick={() => navigate(`/player/${encodeURIComponent(gem.name)}`, { state: { player: gem } })} className="bg-[#16181b] border border-[#ffffff0a] p-6 relative cursor-crosshair hover:bg-[#1e2024] transition-colors">
                <div className="absolute top-4 right-4 bg-[#2ae500]/10 border border-[#2ae500]/20 px-2.5 py-1">
                  <span className="text-[9px] font-headline font-black text-[#2ae500] uppercase tracking-wider">
                    +{(((gem.predicted_value - gem.market_value_in_eur) / gem.market_value_in_eur) * 100).toFixed(0)}% VALUE GAP
                  </span>
                </div>
                <div className="flex gap-5 mb-8 mt-2">
                  <img src={gem.image_url} alt={gem.name} className="w-[100px] h-[100px] object-cover mix-blend-luminosity opacity-80" />
                  <div className="flex flex-col justify-end pb-2">
                    <h4 className="text-2xl font-headline font-black uppercase leading-none mb-2">{gem.name.split(' ').join('\n')}</h4>
                    <p className="text-[10px] text-[#849495] font-headline uppercase font-bold tracking-widest">{gem.current_club_name} / {gem.position?.substring(0,2) || 'CM'}</p>
                  </div>
                </div>
                
                <div className="mb-6">
                  <div className="flex justify-between mb-2">
                    <span className="text-[9px] font-headline font-black text-[#849495] tracking-[0.2em]">{m.name}</span>
                    <span className="text-[10px] font-headline font-black text-[#00f5ff]">{m.val}</span>
                  </div>
                  <div className="h-1 w-full bg-[#111318] rounded-full overflow-hidden">
                    <div className={`h-full ${m.color}`} style={{ width: `${m.val}%` }}></div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#111318] p-3 border-l-2 border-[#849495]/30">
                    <p className="text-[8px] font-headline font-black text-[#849495] uppercase tracking-[0.2em] mb-1">Market Value</p>
                    <p className="text-sm font-headline font-black text-white">{formatCurrency(gem.market_value_in_eur)}</p>
                  </div>
                  <div className="bg-[#111318] p-3 border-l-2 border-[#2ae500]">
                    <p className="text-[8px] font-headline font-black text-[#849495] uppercase tracking-[0.2em] mb-1">AI Prediction</p>
                    <p className="text-sm font-headline font-black text-[#2ae500]">{formatCurrency(gem.predicted_value)}</p>
                  </div>
                </div>
              </div>
            )})}
          </div>
        </section>

        <div className="grid grid-cols-12 gap-8 mb-12">
          {/* Left Column (Discrepancies Table & Tactical Diamonds) */}
          <div className="col-span-12 xl:col-span-8 flex flex-col gap-8">
            <section className="bg-[#16181b] border border-[#ffffff0a] flex-1">
              <div className="flex justify-between items-center p-6 border-b border-[#ffffff0a]">
                <h3 className="font-headline font-black text-[11px] tracking-[0.2em] text-[#849495] uppercase">Top Market Discrepancies</h3>
                <a href="#" className="font-headline font-bold text-[9px] tracking-widest text-[#00f5ff] border-b border-[#00f5ff]/30 pb-0.5 hover:text-white transition-colors">DOWNLOAD REPORT</a>
              </div>
              <div className="w-full">
                <div className="grid grid-cols-5 text-[9px] font-headline font-bold text-[#849495] uppercase tracking-widest px-8 py-4 border-b border-[#ffffff0a]">
                  <div className="col-span-2">Player Identity</div>
                  <div>Current Value</div>
                  <div>AI Projected</div>
                  <div>Growth %</div>
                  <div>Conf. %</div>
                </div>
                {[
                  { name: "Rafael Leão", id: "PT-LE-17", cv: "€90.0M", ai: "€125.4M", gro: "+39.3%", conf: "94.2%", p: { name: "Rafael Leão", position: "LW", age: 24, current_club_name: "AC Milan", market_value_in_eur: 90000000, predicted_value: 125400000 } },
                  { name: "Evan Ferguson", id: "IE-FE-28", cv: "€65.0M", ai: "€88.2M", gro: "+35.7%", conf: "88.5%", p: { name: "Evan Ferguson", position: "ST", age: 19, current_club_name: "Brighton", market_value_in_eur: 65000000, predicted_value: 88200000 } },
                  { name: "Ousmane Diomande", id: "CI-DI-02", cv: "€40.0M", ai: "€62.0M", gro: "+55.0%", conf: "91.1%", p: { name: "Ousmane Diomande", position: "CB", age: 20, current_club_name: "Sporting CP", market_value_in_eur: 40000000, predicted_value: 62000000 } },
                  { name: "Savinho", id: "BR-SA-11", cv: "€30.0M", ai: "€48.5M", gro: "+61.6%", conf: "86.3%", p: { name: "Savinho", position: "RW", age: 20, current_club_name: "Girona", market_value_in_eur: 30000000, predicted_value: 48500000 } }
                ].map((row, i) => (
                  <div key={i} onClick={() => navigate(`/player/${encodeURIComponent(row.name)}`, { state: { player: row.p } })} className="grid grid-cols-5 items-center px-8 py-5 border-b border-[#ffffff0a] hover:bg-[#1e2024] cursor-crosshair transition-colors">
                    <div className="col-span-2">
                       <p className="font-headline font-black text-white text-sm mb-0.5">{row.name}</p>
                       <p className="font-headline font-bold text-[8px] text-[#849495] tracking-[0.2em]">ID: {row.id}</p>
                    </div>
                    <div className="font-headline font-bold text-sm text-[#849495]">{row.cv}</div>
                    <div className="font-headline font-black text-sm text-[#2ae500]">{row.ai}</div>
                    <div className="font-headline font-black text-xs text-[#2ae500] flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">trending_up</span> {row.gro}
                    </div>
                    <div className="font-headline font-bold text-xs text-[#849495]">{row.conf}</div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-headline font-black text-[11px] tracking-[0.2em] text-[#849495] uppercase">Moneyball Tactical Engine</h3>
                <div className="flex gap-2">
                  {['Ligue 1', 'Premier League', 'All Top 5'].map(league => (
                    <button 
                      key={league}
                      onClick={() => setActiveLeague(league)}
                      className={
                        activeLeague === league 
                          ? "bg-[#00f5ff] text-[#002021] text-[9px] font-headline font-black uppercase tracking-widest px-4 py-2 shadow-[0_0_10px_rgba(0,245,255,0.2)] transition-colors"
                          : "bg-[#1e2024] border border-[#ffffff0a] text-white text-[9px] font-headline font-bold uppercase tracking-widest px-4 py-2 hover:bg-[#ffffff10] transition-colors"
                      }
                    >
                      {league}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                <TacticalDiamond 
                  score={activeLeague === 'Premier League' ? '9.2' : activeLeague === 'Ligue 1' ? '7.9' : '8.4'} 
                  color="#00f5ff" 
                  label="Attacking Yield" 
                  subtitle="XG Efficiency" 
                />
                <TacticalDiamond 
                  score={activeLeague === 'Premier League' ? '8.8' : activeLeague === 'Ligue 1' ? '9.4' : '9.1'} 
                  color="#2ae500" 
                  label="Transition IQ" 
                  subtitle="Recovery Speed" 
                />
                <TacticalDiamond 
                  score={activeLeague === 'Premier League' ? '8.5' : activeLeague === 'Ligue 1' ? '7.2' : '7.8'} 
                  color="#00f5ff" 
                  label="Press Resistance" 
                  subtitle="Ball Retention" 
                />
                <TacticalDiamond 
                  score={activeLeague === 'Premier League' ? '9.1' : activeLeague === 'Ligue 1' ? '8.8' : '9.6'} 
                  color="#2ae500" 
                  label="Lethality Score" 
                  subtitle="Elite Finishing" 
                />
              </div>
            </section>
          </div>

          {/* Right Column */}
          <div className="col-span-12 xl:col-span-4 flex flex-col gap-8">
            <section className="bg-[#16181b] border border-[#ffffff0a] p-6 pb-0 flex-1">
               <div className="flex justify-between items-center mb-8">
                  <h3 className="font-headline font-black text-[11px] tracking-[0.2em] text-[#849495] uppercase">Rising Stars</h3>
                  <span className="material-symbols-outlined text-[#2ae500]">bolt</span>
               </div>
               <div className="space-y-6">
                 {[
                   { n: "LAMINE YAMAL", c: "FC BARCELONA / RW", shift: "+8.4 pts", img: "https://img.a.transfermarkt.technology/portrait/header/937958-1697645068.jpg", v: 75000000 },
                   { n: "WARREN ZAÏRE-EMERY", c: "PSG / CM", shift: "+6.2 pts", img: "https://img.a.transfermarkt.technology/portrait/header/813587-1694769970.jpg", v: 60000000 },
                   { n: "KOBBIE MAINOO", c: "MAN UTD / CM", shift: "+5.8 pts", img: "https://img.a.transfermarkt.technology/portrait/header/841550-1699908126.jpg", v: 35000000 }
                 ].map((s, i) => (
                   <div key={i} onClick={() => navigate(`/player/${encodeURIComponent(s.n)}`, { state: { player: { name: s.n, current_club_name: s.c, age: 19, image_url: s.img, market_value_in_eur: s.v, predicted_value: s.v * 1.5 } } })} className="flex gap-4 items-center cursor-crosshair hover:bg-[#1e2024] p-2 -mx-2 rounded-sm transition-colors">
                     <img 
                      src={s.img} 
                      alt={s.n} 
                      onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${s.n.replace(/ /g, '+')}&background=16181b&color=00f5ff` }}
                      className="w-12 h-12 object-cover grayscale mix-blend-luminosity bg-[#111318]" 
                     />
                     <div className="flex-1">
                       <h4 className="font-headline font-black text-xs text-white tracking-widest uppercase mb-0.5">{s.n}</h4>
                       <p className="font-headline font-bold text-[8px] text-[#849495] tracking-[0.2em]">{s.c}</p>
                     </div>
                     <div className="text-right">
                       <p className="font-headline font-black text-xs text-[#2ae500]">{s.shift}</p>
                       <p className="font-headline font-bold text-[7px] text-[#849495] tracking-widest uppercase">Weekly Shift</p>
                     </div>
                   </div>
                 ))}
               </div>
               <Link to="/momentum" className="block text-center w-full mt-8 mb-6 py-4 bg-[#1e2024] text-[#849495] hover:text-[#00f5ff] hover:bg-[#16181b] border border-transparent hover:border-[#00f5ff]/30 font-headline font-bold text-[9px] tracking-[0.2em] uppercase transition-all shadow-[0_0_10px_rgba(0,245,255,0)] hover:shadow-[0_0_15px_rgba(0,245,255,0.1)]">
                 VIEW FULL MOMENTUM LIST
               </Link>
            </section>

            <section className="bg-[#16181b] border border-[#ffffff0a] p-6">
              <h3 className="font-headline font-black text-[11px] tracking-[0.2em] text-[#849495] uppercase mb-6">Moneyball Analytics</h3>
              <div className="space-y-4">
                <div className="bg-[#111318] p-5">
                  <p className="text-[8px] font-headline font-bold text-[#849495] uppercase tracking-[0.2em] mb-2">Efficiency Rating</p>
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl font-headline font-black text-white">94.2</span>
                    <span className="text-[10px] font-headline font-bold text-[#2ae500]">+2.4% VS LY</span>
                  </div>
                </div>
                <div className="bg-[#111318] p-5">
                  <p className="text-[8px] font-headline font-bold text-[#849495] uppercase tracking-[0.2em] mb-2">Market Volatility Index</p>
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl font-headline font-black text-white">LOW</span>
                    <span className="text-[9px] font-headline font-bold text-[#849495] uppercase tracking-widest">Stable Environment</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
        
        <footer className="flex justify-between items-center text-[9px] font-headline font-bold text-[#849495] tracking-widest uppercase pb-6 pt-4 border-t border-[#ffffff0a]">
          <div className="flex gap-8 items-center">
            <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-[#2ae500] rounded-full shadow-[0_0_8px_#2ae500]"></span> ENGINE: ONLINE</span>
            <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-[#2ae500] rounded-full shadow-[0_0_8px_#2ae500]"></span> DATA FEED: REALTIME</span>
            <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-[#00f5ff] rounded-full shadow-[0_0_8px_#00f5ff]"></span> SECURE TUNNEL: ACTIVE</span>
          </div>
          <div>© 2026 SCOUTVISION INTELLIGENCE. ALL RIGHTS RESERVED.</div>
        </footer>
      </main>
    </div>
  );
}
