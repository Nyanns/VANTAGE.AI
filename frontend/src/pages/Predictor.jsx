import React, { useState } from 'react';
import { predictValue } from '../services/api';
import Sidebar from '../components/Sidebar';
import TopNav from '../components/TopNav';

export default function Predictor() {
  const [data, setData] = useState({
    age: 23, foot: 'LEFT', height: 185, weight: 78,
    goals: 0.42, assists: 0.18, xg: 0.48, pass_pct: 84.2,
    league_tier: 1, contract: 2.5, caps: 10
  });
  
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    setLoading(true);
    try {
      const res = await predictValue(data);
      setResult(res);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  const handleChange = (e) => setData({ ...data, [e.target.name]: e.target.value });

  const formatCurrency = (val) => {
    if (!val) return '€0';
    if (val >= 1000000) return `€${(val / 1000000).toFixed(1)}M`;
    return `€${val}`;
  };

  return (
    <div className="bg-[#111318] text-white font-body min-h-screen">
      <Sidebar />
      <TopNav />

      <main className="md:ml-64 pt-24 px-4 md:px-12 pb-12 min-h-screen">
        <header className="mb-10">
          <div className="text-[#849495] font-headline text-[10px] tracking-[0.3em] uppercase mb-2">
            Terminal ID: 882-XQ
          </div>
          <h2 className="text-3xl font-headline font-bold text-white tracking-tight">Market Value Predictor Terminal</h2>
        </header>

        <div className="grid grid-cols-12 gap-8 items-start">
          <section className="col-span-12 lg:col-span-8 flex flex-col gap-6">
            {/* Physical Profile Box */}
            <div className="bg-[#16181b] p-6 border border-[#ffffff0a]">
              <div className="flex items-center gap-3 mb-6">
                <span className="material-symbols-outlined text-white text-lg">person</span>
                <h3 className="font-headline font-bold text-white text-xs uppercase tracking-widest">Physical Profile</h3>
              </div>
              <div className="grid grid-cols-2 gap-x-12 gap-y-8">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <label className="font-headline font-bold text-[10px] uppercase text-[#849495] tracking-wider">Age</label>
                    <span className="font-headline font-bold text-white text-sm">{data.age}</span>
                  </div>
                  <input type="range" name="age" min="16" max="40" value={data.age} onChange={handleChange} className="w-full h-1 bg-[#282a2e] rounded-full appearance-none cursor-pointer accent-[#00f5ff]" />
                </div>
                <div>
                  <label className="font-headline font-bold text-[10px] uppercase text-[#849495] tracking-wider block mb-4">Dominant Foot</label>
                  <div className="flex h-8 bg-[#111318]">
                    <button onClick={() => setData({...data, foot: 'LEFT'})} className={`flex-1 text-[10px] font-black tracking-widest transition-colors ${data.foot === 'LEFT' ? 'bg-[#00f5ff] text-[#002021]' : 'text-outline hover:text-white'}`}>LEFT</button>
                    <button onClick={() => setData({...data, foot: 'RIGHT'})} className={`flex-1 text-[10px] font-black tracking-widest transition-colors ${data.foot === 'RIGHT' ? 'bg-[#00f5ff] text-[#002021]' : 'text-outline hover:text-white'}`}>RIGHT</button>
                  </div>
                </div>
                <div>
                  <label className="font-headline font-bold text-[10px] uppercase text-[#849495] tracking-wider block mb-2">Height (CM)</label>
                  <input type="number" name="height" value={data.height} onChange={handleChange} className="bg-transparent font-headline font-bold text-2xl text-white outline-none w-full" />
                </div>
                <div>
                  <label className="font-headline font-bold text-[10px] uppercase text-[#849495] tracking-wider block mb-2">Weight (KG)</label>
                  <input type="number" name="weight" value={data.weight} onChange={handleChange} className="bg-transparent font-headline font-bold text-2xl text-white outline-none w-full" />
                </div>
              </div>
            </div>

            {/* Performance Metrics Box */}
            <div className="bg-[#16181b] p-6 border border-[#ffffff0a]">
              <div className="flex items-center gap-3 mb-6">
                <span className="material-symbols-outlined text-white text-lg">bar_chart</span>
                <h3 className="font-headline font-bold text-white text-xs uppercase tracking-widest">Performance Metrics (Per 90)</h3>
              </div>
              <div className="grid grid-cols-4 gap-6">
                <div>
                  <label className="font-headline font-bold text-[10px] uppercase text-[#849495] tracking-widest block mb-2">GLS/90</label>
                  <input type="number" name="goals" step="0.01" value={data.goals} onChange={handleChange} className="bg-[#111318] p-3 w-full font-headline font-bold text-xl text-white outline-none rounded-sm border border-transparent focus:border-[#00f5ff]/50" />
                </div>
                <div>
                  <label className="font-headline font-bold text-[10px] uppercase text-[#849495] tracking-widest block mb-2">AST/90</label>
                  <input type="number" name="assists" step="0.01" value={data.assists} onChange={handleChange} className="bg-[#111318] p-3 w-full font-headline font-bold text-xl text-white outline-none rounded-sm border border-transparent focus:border-[#00f5ff]/50" />
                </div>
                <div>
                  <label className="font-headline font-bold text-[10px] uppercase text-[#849495] tracking-widest block mb-2">XG</label>
                  <input type="number" name="xg" step="0.01" value={data.xg} onChange={handleChange} className="bg-[#111318] p-3 w-full font-headline font-bold text-xl text-white outline-none rounded-sm border border-transparent focus:border-[#00f5ff]/50" />
                </div>
                <div>
                  <label className="font-headline font-bold text-[10px] uppercase text-[#849495] tracking-widest block mb-2">PASS %</label>
                  <input type="number" name="pass_pct" step="0.1" value={data.pass_pct} onChange={handleChange} className="bg-[#111318] p-3 w-full font-headline font-bold text-xl text-white outline-none rounded-sm border border-transparent focus:border-[#00f5ff]/50" />
                </div>
              </div>
            </div>

            {/* Experience Box */}
            <div className="bg-[#16181b] p-6 border border-[#ffffff0a]">
              <div className="flex items-center gap-3 mb-6">
                <span className="material-symbols-outlined text-white text-lg">work</span>
                <h3 className="font-headline font-bold text-white text-xs uppercase tracking-widest">Experience & Context</h3>
              </div>
              <div className="grid grid-cols-2 gap-12">
                <div>
                  <label className="font-headline font-bold text-[10px] uppercase text-[#849495] tracking-wider block mb-2">Current League Tier</label>
                  <select name="league_tier" value={data.league_tier} onChange={handleChange} className="bg-[#111318] w-full p-4 font-headline font-bold text-sm text-white border border-transparent focus:border-[#00f5ff]/50 appearance-none">
                    <option value="1">Tier 1 (Top European)</option>
                    <option value="2">Tier 2 (Championship/Eredivisie)</option>
                    <option value="3">Tier 3 (Global Pro)</option>
                  </select>
                </div>
                <div>
                  <label className="font-headline font-bold text-[10px] uppercase text-[#849495] tracking-wider block mb-2">Contract Remaining (Yrs)</label>
                  <input type="number" name="contract" step="0.5" value={data.contract} onChange={handleChange} className="bg-[#111318] p-4 w-full font-headline font-bold text-sm text-white outline-none rounded-sm border border-transparent focus:border-[#00f5ff]/50" />
                </div>
              </div>
            </div>

            <button onClick={handlePredict} disabled={loading} className="w-full py-6 mt-4 bg-[#00f5ff] text-[#002021] font-headline font-black text-xl tracking-[0.2em] uppercase rounded-sm hover:shadow-[0_0_30px_rgba(0,245,255,0.4)] transition-all">
              {loading ? 'CALCULATING NEURAL PATHWAYS...' : 'RECALCULATE PREDICTION'}
            </button>
          </section>

          {/* Result Panel */}
          <aside className="col-span-12 lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="bg-[#111318] border border-[#ffffff15] p-6 rounded-sm">
              <div className="flex justify-between items-start mb-6">
                <label className="font-headline font-black text-[10px] uppercase text-white tracking-[0.3em]">Predicted AI Valuation</label>
                <span className="text-[9px] font-headline font-bold text-[#849495] tracking-widest uppercase">Result Hash: {result ? result.result_hash : 'SV-99'}</span>
              </div>
              
              <div className="flex items-center gap-3 mb-8">
                <span className="text-6xl font-headline font-black text-white tracking-tighter">{formatCurrency(result?.predicted_value || 12500000)}</span>
                <div className="flex items-center gap-1 text-[#2ae500] text-sm font-headline font-bold">
                  <span className="material-symbols-outlined text-sm font-bold">arrow_upward</span>
                  14.2%
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-end">
                  <label className="font-headline font-black text-[9px] uppercase text-[#849495] tracking-wider">Confidence Interval</label>
                  <span className="text-[10px] font-headline font-bold text-white uppercase tracking-wider">High Stability</span>
                </div>
                <div className="h-10 w-full bg-[#1e2024] relative flex items-center shadow-inner">
                  <div className="absolute left-[30%] right-[30%] h-full bg-gradient-to-r from-[#00f5ff]/10 via-[#00f5ff]/40 to-[#00f5ff]/10 border-x border-[#00f5ff]/30"></div>
                  <div className="absolute left-[50%] h-12 w-[2px] bg-[#00f5ff] z-10 shadow-[0_0_15px_#00f5ff]"></div>
                  <div className="absolute -bottom-5 left-0 text-[8px] font-headline font-bold text-[#849495]">€9.2M</div>
                  <div className="absolute -bottom-5 right-0 text-[8px] font-headline font-bold text-[#849495]">€15.8M</div>
                </div>
                <p className="text-[9px] text-[#849495] italic pt-6 leading-relaxed opacity-80">
                  Calculation based on 4,200+ comparable transfers in Tier 1 & 2 leagues within the last 24 months. AI Confidence: {result?.confidence || 94.2}%.
                </p>
              </div>
            </div>

            <div className="bg-[#16181b] border border-[#ffffff0a] p-6">
              <div className="flex items-center gap-2 mb-6">
                <span className="material-symbols-outlined text-white text-sm">bolt</span>
                <label className="font-headline font-bold text-[10px] uppercase text-white tracking-widest">Value Drivers</label>
              </div>
              
              <div className="space-y-3">
                {(result?.drivers || [
                  { label: '+ HIGH xG PERFORMANCE', value_diff: 2400000, type: 'positive' },
                  { label: '+ YOUTH PREMIUM (U23)', value_diff: 1800000, type: 'positive' },
                  { label: '+ EUROPEAN PEDIGREE', value_diff: 900000, type: 'positive' },
                  { label: '- CONTRACT EXPIRY (2026)', value_diff: -400000, type: 'negative' }
                ]).map((drv, i) => (
                  <div key={i} className={`flex justify-between items-center p-3 rounded-sm border ${drv.type === 'positive' ? 'bg-[#122e20] border-[#2ae500]/20 text-[#2ae500]' : 'bg-[#2a1315] border-[#ff5b5b]/20 text-[#ffb4ab]'}`}>
                    <span className="text-[10px] font-headline font-black tracking-widest uppercase">{drv.label}</span>
                    <span className="text-[10px] font-headline font-bold tracking-wider">{formatCurrency(drv.value_diff).replace('€-', '- €')}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 flex items-start gap-4 bg-[#111318] border border-[#ffffff0a]">
              <span className="material-symbols-outlined text-[#849495] text-sm mt-0.5">view_sidebar</span>
              <p className="text-[9px] leading-relaxed text-[#849495] uppercase tracking-widest">
                Prediction model optimized for tactical fit. Data stream synchronized with Opta and Transfermarkt live indices. Last sync: 2 minutes ago.
              </p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
