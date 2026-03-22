import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import TopNav from '../components/TopNav';

export default function Momentum() {
  const navigate = useNavigate();
  const momentumList = [
    { rank: 1, n: "LAMINE YAMAL", c: "FC BARCELONA / RW", shift: "+8.4", base: "86.2", img: "https://img.a.transfermarkt.technology/portrait/header/937958-1697645068.jpg", flag: "es" },
    { rank: 2, n: "WARREN ZAÏRE-EMERY", c: "PSG / CM", shift: "+6.2", base: "84.5", img: "https://img.a.transfermarkt.technology/portrait/header/813587-1694769970.jpg", flag: "fr" },
    { rank: 3, n: "KOBBIE MAINOO", c: "MAN UTD / CM", shift: "+5.8", base: "82.1", img: "https://img.a.transfermarkt.technology/portrait/header/841550-1699908126.jpg", flag: "gb-eng" },
    { rank: 4, n: "JOÃO NEVES", c: "BENFICA / CDM", shift: "+5.5", base: "83.4", img: "https://img.a.transfermarkt.technology/portrait/header/670681-1681206105.jpg", flag: "pt" },
    { rank: 5, n: "LENY YORO", c: "LILLE / CB", shift: "+5.1", base: "81.9", img: "https://img.a.transfermarkt.technology/portrait/header/922241-1688647573.jpg", flag: "fr" },
    { rank: 6, n: "ARDA GÜLER", c: "REAL MADRID / CAM", shift: "+4.9", base: "84.0", img: "https://img.a.transfermarkt.technology/portrait/header/793392-1686052062.jpg", flag: "tr" },
    { rank: 7, n: "JORREL HATO", c: "AJAX / CB", shift: "+4.4", base: "80.2", img: "https://img.a.transfermarkt.technology/portrait/header/916733-1678122853.jpg", flag: "nl" },
    { rank: 8, n: "RICO LEWIS", c: "MAN CITY / RB", shift: "+4.1", base: "79.8", img: "https://img.a.transfermarkt.technology/portrait/header/857322-1678122853.jpg", flag: "gb-eng" },
  ];

  return (
    <div className="bg-[#111318] text-white font-body min-h-screen">
      <Sidebar />
      <TopNav>
        <span className="material-symbols-outlined text-[#00f5ff] text-xl ml-4">bolt</span>
        <span className="font-headline font-black tracking-widest text-[#e9feff] text-xs uppercase ml-2">Momentum Tracker</span>
      </TopNav>

      <main className="md:ml-64 pt-24 px-4 md:px-12 pb-12 min-h-screen">
        <header className="mb-10 flex justify-between items-end">
          <div>
            <div className="flex items-center gap-2 text-[#00f5ff] font-headline text-xs tracking-[0.3em] uppercase mb-2">
              <span className="material-symbols-outlined text-sm">trending_up</span> Live Shift Analysis
            </div>
            <h2 className="text-4xl font-headline font-bold text-white tracking-tight uppercase">Global Momentum List</h2>
            <p className="text-[#849495] text-xs mt-2 uppercase tracking-widest">U21 Elite Players demonstrating extreme AI Valuation Velocity (Weekly)</p>
          </div>
          <Link to="/" className="text-[10px] font-headline font-bold uppercase tracking-widest text-[#849495] hover:text-white flex items-center gap-2 transition-colors">
            <span className="material-symbols-outlined text-sm">arrow_back</span> Back to Terminal
          </Link>
        </header>

        <section className="bg-[#16181b] border border-[#ffffff0a]">
          <div className="grid grid-cols-12 text-[9px] font-headline font-bold text-[#849495] uppercase tracking-[0.2em] px-8 py-5 border-b border-[#ffffff0a] bg-[#1a1c20]">
            <div className="col-span-1">Rank</div>
            <div className="col-span-5">Elite Prospect</div>
            <div className="col-span-2">Base Rating</div>
            <div className="col-span-2 text-right">Weekly Velocity</div>
            <div className="col-span-2 text-right">Momentum Trend</div>
          </div>
          
          <div className="divide-y divide-[#ffffff0a]">
            {momentumList.map((player) => (
              <div 
                 key={player.rank} 
                 onClick={() => navigate(`/player/${encodeURIComponent(player.n)}`, { state: { player: { name: player.n, current_club_name: player.c, age: 19, image_url: player.img, market_value_in_eur: 50000000, predicted_value: 80000000 } } })}
                 className="grid grid-cols-12 items-center px-8 py-4 hover:bg-[#1e2024] transition-colors cursor-crosshair group"
              >
                <div className="col-span-1 font-headline font-black text-xl text-[#4a5455] group-hover:text-white transition-colors">0{player.rank}</div>
                <div className="col-span-5 flex gap-5 items-center">
                  <div className="relative">
                    <img 
                      src={player.img} 
                      alt={player.n} 
                      onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${player.n.replace(/ /g, '+')}&background=111318&color=00f5ff` }}
                      className="w-14 h-14 object-cover border border-[#00f5ff]/20 bg-[#111318]" 
                    />
                    <img src={`https://flagcdn.com/w20/${player.flag}.png`} alt="flag" className="absolute -bottom-1 -right-1 w-4 border border-[#16181b]" />
                  </div>
                  <div>
                    <h4 className="font-headline font-black text-sm text-white uppercase tracking-wider mb-1">{player.n}</h4>
                    <p className="font-headline font-bold text-[9px] text-[#849495] tracking-[0.2em]">{player.c}</p>
                  </div>
                </div>
                <div className="col-span-2">
                  <span className="bg-[#111318] border border-[#ffffff10] px-3 py-1.5 text-xs font-headline font-bold tracking-widest">{player.base}</span>
                </div>
                <div className="col-span-2 text-right">
                  <span className="font-headline font-black text-lg text-[#2ae500] tracking-tighter">{player.shift} <span className="text-[10px] tracking-widest text-[#849495]">PTS</span></span>
                </div>
                <div className="col-span-2 flex justify-end">
                  <div className="h-6 w-24 bg-[#111318] relative flex items-center border border-[#2ae500]/20 hidden sm:flex">
                     {/* Simulating a mini sparkline chart */}
                     <span className="material-symbols-outlined text-[#2ae500] text-lg absolute -right-2 drop-shadow-[0_0_8px_rgba(42,229,0,0.8)]">moving</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
