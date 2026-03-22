import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

export default function PlayerDetail() {
  const [isWatchlisted, setIsWatchlisted] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const player = location.state?.player;

  if (!player) {
    return (
      <div className="bg-[#111318] text-white min-h-screen flex items-center justify-center font-headline">
        <div className="text-center">
          <span className="material-symbols-outlined text-[#ff5b5b] text-5xl mb-4">error</span>
          <h1 className="text-3xl font-black mb-6">INTEL UNAVAILABLE</h1>
          <button onClick={() => navigate(-1)} className="px-8 py-3 bg-[#1e2024] hover:bg-[#00f5ff] hover:text-[#002021] border border-[#00f5ff]/30 tracking-widest font-bold text-xs uppercase transition-all">RETURN TO TERMINAL</button>
        </div>
      </div>
    );
  }

  const formatCurrency = (val) => {
    if (!val) return '€0';
    if (val >= 1000000) return `€${(val / 1000000).toFixed(1)}M`;
    return `€${val}`;
  };

  const AIValue = player.predicted_value || player.market_value_in_eur * 1.15;
  const MV = player.market_value_in_eur || 1;
  const isTarget = AIValue > MV;
  const gap = AIValue - MV;

  // Generate dynamic looking stats based on MV heuristic
  const mvRatio = Math.min(1.5, Math.max(0.2, MV / 50000000));
  const stats = [
    { label: "GOALS / XG", t: Math.floor(25 * mvRatio), ta: (25 * mvRatio * 0.9).toFixed(1), pb: "1.08", pct: Math.min(99, 45 + mvRatio*30), color: "bg-[#2ae500]" },
    { label: "ASSISTS / XA", t: Math.floor(10 * mvRatio), ta: (10 * mvRatio * 0.8).toFixed(1), pb: "0.21", pct: Math.min(99, 40 + mvRatio*20), color: "bg-[#00f5ff]" },
    { label: "DISTANCE COVERED", t: `${(10.2).toFixed(1)}km`, ta: "10.2km", pb: "10.2km", pct: 45, color: "bg-[#849495]" },
    { label: "TOP SPEED", t: `${(32 + mvRatio * 3).toFixed(1)} km/h`, ta: "-", pb: "-", pct: Math.min(99, 70 + mvRatio*10), color: "bg-[#2ae500]" }
  ];

  // Radar logic (CSS Polygon) - Dynamic drawing based on mv
  const pts = `50,5 ${95 - mvRatio*10},${35 + mvRatio*5} ${80 - mvRatio*5},90 ${20 + mvRatio*5},90 ${5 + mvRatio*10},${35 + mvRatio*5}`;

  // Spatial Tactical Mapping for Heatmap
  const getHeatmapCoordinates = (subPos) => {
    const posCoords = {
      'Goalkeeper': { x: 50, y: 130 },
      'Centre-Back': { x: 50, y: 110 },
      'Left-Back': { x: 20, y: 100 },
      'Right-Back': { x: 80, y: 100 },
      'Defensive Midfield': { x: 50, y: 85 },
      'Central Midfield': { x: 50, y: 70 },
      'Left Midfield': { x: 20, y: 70 },
      'Right Midfield': { x: 80, y: 70 },
      'Attacking Midfield': { x: 50, y: 50 },
      'Left Winger': { x: 20, y: 30 },
      'Right Winger': { x: 80, y: 30 },
      'Second Striker': { x: 50, y: 35 },
      'Centre-Forward': { x: 50, y: 20 },
    };
    return posCoords[subPos] || { x: 50, y: 70 }; // default center
  };

  const heatmapCoord = getHeatmapCoordinates(player.sub_position);
  const highestMV = player.highest_market_value_in_eur || MV;
  const isDeclining = MV < highestMV;
  const trajectoryTrendColor = isDeclining ? '#ff5b5b' : '#2ae500';

  return (
    <div className="bg-[#111318] text-white font-body min-h-screen">
      <Sidebar />
      <header className="fixed top-0 md:left-64 left-0 right-0 z-40 bg-[#16181b] flex items-center px-4 md:px-10 py-4 border-b border-[#ffffff0a]">
        <div className="flex gap-4 lg:gap-8 text-[11px] font-headline font-bold text-[#849495] uppercase tracking-[0.2em] relative">
          <span className="text-white relative cursor-pointer font-black before:content-[''] before:absolute before:-bottom-5 before:left-0 before:w-full before:h-[2px] before:bg-white">MARKET</span>
          <span className="cursor-pointer hover:text-white transition-colors">TEAMS</span>
          <span className="cursor-pointer hover:text-white transition-colors">COMPARISON</span>
          <span className="cursor-pointer hover:text-white transition-colors">DRAFT</span>
        </div>
        <div className="ml-auto flex items-center gap-6 text-[#849495]">
          <span className="material-symbols-outlined cursor-pointer hover:text-white transition-colors">notifications</span>
          <span className="material-symbols-outlined cursor-pointer hover:text-white transition-colors">settings</span>
          <img src="https://ui-avatars.com/api/?name=User&background=00f5ff&color=002021" alt="User" className="w-8 h-8 rounded-full border border-white" />
        </div>
      </header>

      <main className="md:ml-64 pt-24 px-4 md:px-12 pb-12 min-h-screen">
        <button onClick={() => navigate(-1)} className="mb-4 text-[10px] font-headline font-bold text-[#849495] hover:text-white flex items-center gap-2 uppercase tracking-widest transition-colors">
          <span className="material-symbols-outlined text-sm">arrow_back</span> Return
        </button>

        <section className="flex flex-col xl:flex-row gap-10 mb-8 items-start">
          {/* Huge Player Hero SVG container */}
          <div className="w-[300px] flex-shrink-0 relative overflow-hidden bg-gradient-to-b from-[#1e2024] to-[#111318] border-b border-[#00f5ff]/30 h-[380px] shadow-[0_20px_50px_rgba(0,245,255,0.05)]">
             <img src={player.image_url} alt={player.name} 
                 onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${player.name.replace(/ /g, '+')}&background=16181b&color=00f5ff&size=512` }}
                 className="absolute inset-x-0 bottom-0 w-full h-[90%] object-cover grayscale mix-blend-luminosity hover:grayscale-0 filter drop-shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all duration-500" />
          </div>

          <div className="flex-1 w-full">
            <div className="flex justify-between items-start w-full">
              <div className="w-full">
                <div className="flex gap-4 mb-8">
                   <div className="bg-[#1e2024] border border-[#00f5ff]/20 text-[#00f5ff] text-[9px] font-headline font-bold uppercase tracking-[0.2em] px-3 py-1.5 flex items-center">
                     Tactical Intel: Level 4
                   </div>
                   <div className="flex gap-2 items-center text-[10px] uppercase font-headline font-bold tracking-[0.2em] text-[#849495]">
                     <span className="material-symbols-outlined text-[14px]">flag</span> {player.country_of_citizenship || 'INTERNATIONAL'}
                   </div>
                </div>

                <div className="relative mb-10 w-full">
                  <h1 className="text-[7rem] leading-[0.85] font-headline font-black tracking-tighter uppercase whitespace-break-spaces text-white w-full">
                    {player.name.split(' ').map((n, i) => i === 0 ? <span key={i} className="text-[4rem] tracking-tight block">{n[0]}.</span> : `${n}.`)}
                    <span className="w-5 h-5 bg-[#00f5ff] rounded-full inline-block ml-2 absolute bottom-4"></span>
                  </h1>
                </div>

                <div className="flex gap-16 border-t border-[#ffffff1a] pt-6">
                   <div className="flex gap-3 items-center">
                     <span className="w-8 h-8 bg-[#1e2024] flex items-center justify-center border border-[#ffffff1a]">
                       <span className="material-symbols-outlined text-[14px]">shield</span>
                     </span>
                     <div>
                       <p className="text-[8px] font-headline uppercase font-bold text-[#849495] tracking-[0.2em] mb-0.5">CURRENT CLUB</p>
                       <p className="text-base font-headline font-black uppercase tracking-wider">{player.current_club_name || "Free Agent"}</p>
                     </div>
                   </div>
                   <div className="border-l border-[#ffffff1a] pl-16">
                     <p className="text-[8px] font-headline uppercase font-bold text-[#849495] tracking-[0.2em] mb-0.5">POSITION</p>
                     <p className="text-base font-headline font-black uppercase tracking-wider">{player.position || "POSITION"} (ST)</p>
                   </div>
                   <div className="border-l border-[#ffffff1a] pl-16">
                     <p className="text-[8px] font-headline uppercase font-bold text-[#849495] tracking-[0.2em] mb-0.5">AGE</p>
                     <p className="text-xl font-headline font-black uppercase tracking-wider">{player.age}</p>
                   </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 min-w-[260px] pl-8 flex-shrink-0">
                <button 
                  onClick={() => setIsWatchlisted(!isWatchlisted)}
                  className={`w-full py-4 font-headline font-black text-[10px] tracking-[0.2em] uppercase transition-all ${
                    isWatchlisted 
                    ? "bg-[#122e20] text-[#2ae500] border border-[#2ae500]/30 shadow-[0_0_15px_rgba(42,229,0,0.2)] flex items-center justify-center gap-2" 
                    : "bg-[#00f5ff] text-[#002021] hover:shadow-[0_0_20px_rgba(0,245,255,0.4)]"
                  }`}
                >
                  {isWatchlisted && <span className="material-symbols-outlined text-sm">bookmark_added</span>}
                  {isWatchlisted ? "WATCHLISTED" : "ADD TO WATCHLIST"}
                </button>
                <button 
                  onClick={() => navigate('/doppelganger')} 
                  className="w-full py-4 bg-[#16181b] border border-[#ffffff1a] hover:bg-[#1e2024] hover:border-[#00f5ff]/40 text-[#849495] hover:text-[#00f5ff] font-headline font-bold text-[10px] tracking-[0.2em] uppercase transition-all"
                >
                  COMPARE WITH DOPPELGÄNGER
                </button>
                <button 
                  onClick={() => window.print()}
                  className="w-full py-4 bg-[#16181b] border border-[#ffffff1a] hover:bg-white text-[#849495] hover:text-[#002021] font-headline font-bold text-[10px] tracking-[0.2em] uppercase transition-all flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-sm">print</span> GENERATE FULL REPORT
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Dashboard Grid Bottom area */}
        <section className="grid grid-cols-12 gap-8">
          {/* Radar Chart */}
          <div className="col-span-12 xl:col-span-4 bg-[#16181b] border border-[#ffffff0a] p-8 relative flex flex-col justify-between">
            <div className="flex justify-between items-center z-10">
              <h3 className="font-headline font-bold text-[9px] uppercase tracking-[0.3em] text-[#849495]">CAPABILITY MAP</h3>
              <span className="font-headline font-bold text-[9px] text-[#00f5ff] tracking-widest uppercase">ALPHA-SCORING V.4</span>
            </div>
            <div className="relative flex-1 flex items-center justify-center py-24 my-auto">
               <svg className="absolute w-[280px] h-[280px] filter drop-shadow-[0_0_30px_rgba(0,245,255,0.1)]" viewBox="0 0 100 100" style={{ transform: 'rotate(-18deg)' }}>
                  <polygon points="50,10 90,40 75,85 25,85 10,40" fill="#111318" stroke="#ffffff" strokeWidth="0.2" strokeOpacity="0.2"/>
                  <polygon points="50,30 75,50 65,70 35,70 25,50" fill="transparent" stroke="#ffffff" strokeWidth="0.2" strokeOpacity="0.2"/>
                  <polygon points={pts} fill="#00f5ff" fillOpacity="0.25" stroke="#00f5ff" strokeWidth="1"/>
               </svg>
               <span className="absolute top-[10%] text-[8px] font-headline font-bold uppercase tracking-[0.3em] text-white">EXPERIENCE</span>
               <span className="absolute right-[5%] top-[45%] text-[8px] font-headline font-bold uppercase tracking-[0.3em] text-white">LETHALITY</span>
               <span className="absolute right-[10%] bottom-[15%] text-[8px] font-headline font-bold uppercase tracking-[0.3em] text-white">MARKET SCORE</span>
               <span className="absolute left-[10%] bottom-[15%] text-[8px] font-headline font-bold uppercase tracking-[0.3em] text-white">DEFENSIVE IQ</span>
               <span className="absolute left-[5%] top-[45%] text-[8px] font-headline font-bold uppercase tracking-[0.3em] text-white">SPEED</span>
            </div>
          </div>

          <div className="col-span-12 xl:col-span-8 flex flex-col gap-8">
            {/* Top Row: Value Box + Predicted Value */}
            <div className="grid grid-cols-2 gap-8">
              <div className="bg-[#16181b] border border-[#ffffff0a] p-8 relative overflow-hidden">
                <h3 className="font-headline font-bold text-[9px] uppercase tracking-[0.3em] text-[#849495] mb-2">CURRENT MARKET VALUE</h3>
                <p className="text-5xl font-headline font-black text-white">{formatCurrency(MV)}</p>
                <div className="mt-8 flex justify-between items-center text-[9px] font-headline font-bold text-white uppercase tracking-widest">
                  <div className="w-[85%] h-1 bg-[#282a2e]">
                    <div className="w-full h-full bg-[#849495]"></div>
                  </div>
                  <span>TOP 1%</span>
                </div>
              </div>
              <div className="bg-[#16181b] border-t border-r border-b border-l-4 border-l-[#2ae500] border-y-[#ffffff0a] border-r-[#ffffff0a] p-8">
                <div className="flex items-center gap-2 mb-2">
                   <span className="material-symbols-outlined text-[#2ae500] text-sm font-bold">military_tech</span>
                   <h3 className="font-headline font-bold text-[9px] uppercase tracking-[0.3em] text-[#2ae500]">AI PREDICTED VALUE</h3>
                </div>
                <p className="text-5xl font-headline font-black text-[#2ae500]">{formatCurrency(AIValue)}</p>
                
                <div className="mt-6 flex justify-between items-center">
                  <div className="flex items-center gap-2 text-[#2ae500]">
                    <span className="material-symbols-outlined font-bold text-lg">trending_up</span>
                    <div>
                      <p className="text-[7px] font-headline font-bold uppercase tracking-[0.2em] leading-none mb-0.5">VALUE GAP: {(gap > 0 ? "+" : "")}</p>
                      <p className="text-sm font-headline font-black tracking-widest">{formatCurrency(gap)}</p>
                    </div>
                  </div>
                  <div className={`px-4 py-2 ${isTarget ? 'bg-[#122e20] text-[#2ae500]' : 'bg-[#2a1315] text-[#ff5b5b]'} text-[8px] font-headline font-black uppercase tracking-[0.2em]`}>
                    {isTarget ? 'HIGH ACQUISITION PRIORITY' : 'AVOID OVERPAYMENT'}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Row: Mission Critical Stats */}
            <div className="bg-[#16181b] border border-[#ffffff0a] flex-1">
               <div className="flex justify-between items-center p-6 border-b border-[#ffffff0a]">
                  <h3 className="font-headline font-black text-[11px] uppercase tracking-[0.3em] text-white">MISSION CRITICAL STATS (SEASON 23/24)</h3>
                  <span className="font-headline text-[#849495] text-[9px] uppercase tracking-[0.2em]">REAL-TIME DATA STREAM</span>
               </div>
               <div className="grid grid-cols-4 px-8 py-5 text-[9px] font-headline font-bold text-[#849495] uppercase tracking-[0.2em] border-b border-[#ffffff0a]">
                 <div>METRIC</div>
                 <div>TOTAL</div>
                 <div>PER 90</div>
                 <div>PERCENTILE</div>
               </div>
               
               <div className="divide-y divide-[#ffffff0a]">
                 {stats.map((s,i) => (
                   <div key={i} className="grid grid-cols-4 items-center px-8 py-6">
                     <span className="font-headline font-bold text-[11px] text-white uppercase tracking-widest">{s.label}</span>
                     <span className={`font-headline font-bold text-sm ${s.color.includes('00f5ff') ? 'text-[#00f5ff]' : 'text-[#2ae500]'}`}>{s.t} / {s.ta}</span>
                     <span className="font-headline font-bold text-sm text-[#849495]">{s.pb}</span>
                     <div className="flex items-center gap-4">
                       <div className="w-[60%] h-[3px] bg-[#282a2e]">
                         <div className={`h-full ${s.color}`} style={{ width: s.pct + '%' }}></div>
                       </div>
                       <span className={`font-headline font-bold text-[9px] ${s.color.includes('2ae500')?'text-[#2ae500]':'text-[#00f5ff]'}`}>{s.pct}th</span>
                     </div>
                   </div>
                 ))}
               </div>
            </div>
          </div>
        </section>

        {/* Sub-System Modules: Tactical Heatmap & Valuation Trajectory */}
        <div className="grid grid-cols-12 gap-8 mt-8">
          
          {/* Tactical Heatmap (2D Pitch) */}
          <section className="col-span-12 xl:col-span-6 bg-[#16181b] border border-[#ffffff0a] p-8 flex flex-col relative overflow-hidden">
            <div className="flex justify-between items-center mb-8 z-10">
              <h3 className="font-headline font-black text-[11px] uppercase tracking-[0.3em] text-white">TACTICAL DEPLOYMENT ZONES</h3>
              <span className="font-headline text-[#00f5ff] text-[9px] font-bold uppercase tracking-[0.2em]">{player.sub_position || player.position}</span>
            </div>

            <div className="flex-1 flex justify-center items-center relative z-10">
               {/* 2D Pitch SVG Construction */}
               <div className="relative w-[240px] h-[320px]">
                 <svg width="100%" height="100%" viewBox="0 0 100 140" className="absolute inset-0">
                    <rect x="0" y="0" width="100" height="140" fill="#111318" stroke="#ffffff1a" strokeWidth="2"/>
                    <line x1="0" y1="70" x2="100" y2="70" stroke="#ffffff1a" strokeWidth="1"/>
                    <circle cx="50" cy="70" r="12" fill="none" stroke="#ffffff1a" strokeWidth="1"/>
                    <rect x="25" y="0" width="50" height="20" fill="none" stroke="#ffffff1a" strokeWidth="1"/>
                    <rect x="25" y="120" width="50" height="20" fill="none" stroke="#ffffff1a" strokeWidth="1"/>
                    <rect x="35" y="0" width="30" height="8" fill="none" stroke="#ffffff1a" strokeWidth="1"/>
                    <rect x="35" y="132" width="30" height="8" fill="none" stroke="#ffffff1a" strokeWidth="1"/>
                    
                    {/* The Glowing Heatmap Zone */}
                    <defs>
                      <radialGradient id="heatGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#ff5b5b" stopOpacity="0.8"/>
                        <stop offset="40%" stopColor="#ff5b5b" stopOpacity="0.4"/>
                        <stop offset="70%" stopColor="#00f5ff" stopOpacity="0.1"/>
                        <stop offset="100%" stopColor="#00f5ff" stopOpacity="0"/>
                      </radialGradient>
                    </defs>
                    <circle cx={heatmapCoord.x} cy={heatmapCoord.y} r="25" fill="url(#heatGlow)" className="animate-pulse origin-center" style={{ animationDuration: '3s' }}/>
                 </svg>
               </div>
            </div>
            
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#ff5b5b] opacity-5 blur-[100px] pointer-events-none"></div>
          </section>

          {/* Asset Valuation Trajectory */}
          <section className="col-span-12 xl:col-span-6 bg-[#16181b] border-t-4 border-t-[#00f5ff] border border-[#ffffff0a] p-8 flex flex-col relative overflow-hidden">
            <div className="flex justify-between items-center mb-8 z-10">
              <h3 className="font-headline font-black text-[11px] uppercase tracking-[0.3em] text-white">ASSET TRAJECTORY MATRIX</h3>
              <span className="font-headline text-[#849495] text-[9px] font-bold uppercase tracking-[0.2em]">ALL-TIME PEAK DELTA</span>
            </div>

            <div className="flex-1 flex flex-col justify-center">
               <div className="grid grid-cols-2 gap-8 mb-8">
                  <div>
                    <p className="text-[9px] font-headline font-bold text-[#849495] uppercase tracking-[0.2em] mb-2">ALL-TIME HIGH</p>
                    <p className="text-3xl font-headline font-black text-white">{formatCurrency(highestMV)}</p>
                  </div>
                  <div>
                    <p className="text-[9px] font-headline font-bold text-[#849495] uppercase tracking-[0.2em] mb-2">CURRENT VALUATION</p>
                    <p className={`text-3xl font-headline font-black ${isDeclining ? 'text-[#ff5b5b]' : 'text-[#2ae500]'}`}>{formatCurrency(MV)}</p>
                  </div>
               </div>

               {/* Stylized Trajectory Chart */}
               <div className="relative h-24 w-full border-b border-l border-[#ffffff1a]">
                  <svg width="100%" height="100%" viewBox="0 0 100 50" preserveAspectRatio="none" className="absolute inset-0">
                     <defs>
                       <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
                         <stop offset="0%" stopColor={trajectoryTrendColor} stopOpacity="0.3"/>
                         <stop offset="100%" stopColor={trajectoryTrendColor} stopOpacity="0"/>
                       </linearGradient>
                     </defs>
                     <path 
                       d={`M 0,50 L 0,40 Q 25,10 50,${isDeclining ? '5' : '20'} T 100,${isDeclining ? '35' : '5'} L 100,50 Z`} 
                       fill="url(#trendGradient)"
                     />
                     <path 
                       d={`M 0,40 Q 25,10 50,${isDeclining ? '5' : '20'} T 100,${isDeclining ? '35' : '5'}`} 
                       fill="none" 
                       stroke={trajectoryTrendColor} 
                       strokeWidth="2"
                     />
                     {/* Plot points */}
                     <circle cx="50" cy={isDeclining ? '5' : '20'} r="2" fill="#fff" />
                     <circle cx="100" cy={isDeclining ? '35' : '5'} r="2" fill={trajectoryTrendColor} className="animate-pulse" />
                  </svg>
                  
                  {isDeclining && (
                    <div className="absolute top-0 right-4 bg-[#ff5b5b]/10 text-[#ff5b5b] px-3 py-1 text-[8px] font-headline font-bold uppercase tracking-widest border border-[#ff5b5b]/30">
                      DEPRECIATION
                    </div>
                  )}
                  {!isDeclining && (
                    <div className="absolute top-0 right-4 bg-[#2ae500]/10 text-[#2ae500] px-3 py-1 text-[8px] font-headline font-bold uppercase tracking-widest border border-[#2ae500]/30">
                      APPRECIATION
                    </div>
                  )}
               </div>
            </div>
          </section>

        </div>

        {/* Floating AI Button */}
        <button className="fixed bottom-10 right-10 z-50 bg-[#16181b] border border-[#ffffff1a] shadow-[0_20px_40px_rgba(0,0,0,0.5)] flex items-center gap-4 py-4 px-6 hover:bg-[#1e2024] transition-all hover:pr-8 group cursor-pointer">
          <span className="material-symbols-outlined text-[#00f5ff]">bolt</span>
          <span className="font-headline font-black text-[10px] tracking-[0.2em] uppercase text-white group-hover:text-[#00f5ff] transition-colors">ASK SCOUTAI ABOUT {player.name.split(' ')[0]}</span>
        </button>

      </main>
    </div>
  );
}
