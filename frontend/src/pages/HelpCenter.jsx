import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import TopNav from '../components/TopNav';

const GlossaryItem = ({ term, short, definition }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-[#16181b] border border-[#ffffff0a] mb-4 overflow-hidden transition-all duration-300">
      <button 
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center p-6 text-left hover:bg-[#1e2024] transition-colors"
      >
        <div className="flex gap-4 items-center">
           <span className="material-symbols-outlined text-[#00f5ff] text-xl">memory</span>
           <div>
             <h4 className="font-headline font-black text-white text-lg tracking-wider uppercase">{term}</h4>
             <p className="font-headline font-bold text-[9px] text-[#849495] tracking-[0.2em] uppercase">{short}</p>
           </div>
        </div>
        <span className="material-symbols-outlined text-[#849495] transition-transform duration-300" style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}>keyboard_arrow_down</span>
      </button>
      
      <div className={`px-6 border-t border-[#00f5ff]/20 bg-[#111318] transition-all duration-300 ease-in-out ${open ? 'max-h-96 py-6 opacity-100' : 'max-h-0 py-0 opacity-0 overflow-hidden border-t-0'}`}>
        <p className="font-body text-[#849495] text-sm leading-relaxed border-l-2 border-[#2ae500] pl-4">{definition}</p>
      </div>
    </div>
  );
};

export default function HelpCenter() {
  const navigate = useNavigate();

  return (
    <div className="bg-[#111318] text-white font-body min-h-screen">
      <Sidebar />
      <TopNav>
        <span className="material-symbols-outlined text-[#00f5ff] text-xl ml-4">support_agent</span>
        <span className="font-headline font-black tracking-widest text-[#e9feff] text-xs uppercase ml-2">Intelligence Support Base</span>
      </TopNav>

      <main className="md:ml-64 pt-24 px-4 md:px-12 pb-12 min-h-screen">
        <header className="mb-12 border-b border-[#ffffff0a] pb-10">
          <div className="flex items-center gap-3 text-[#00f5ff] font-headline text-[10px] tracking-[0.3em] uppercase mb-4">
            <span className="w-1.5 h-1.5 bg-[#00f5ff] rounded-full shadow-[0_0_8px_#00f5ff]"></span> Database Operations
          </div>
          <h2 className="text-5xl font-headline font-black text-white tracking-tighter uppercase mb-4">How can we assist your operation?</h2>
          <p className="text-[#849495] text-sm uppercase font-headline tracking-widest max-w-2xl leading-loose">
            Access secure documentation, interpret complex AI neural outputs, or contact our engineering tier directly.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            { t: "Technical Docs", d: "API Endpoints & Neural Architecture.", i: "description" },
            { t: "Billing & Licenses", d: "Manage your Tier 4 Access passes.", i: "payments" },
            { t: "System Reliability", d: "Current engine load: OPTIMAL (99.9%).", i: "dns" },
            { t: "Direct Comlink", d: "Open a secure ticket to an Engineer.", i: "mic" },
          ].map((c, i) => (
            <div key={i} className="bg-[#16181b] border-t-2 border-t-[#00f5ff] border-[#ffffff0a] border-x border-b p-8 hover:bg-[#1e2024] hover:-translate-y-1 transition-all cursor-pointer group shadow-lg">
               <span className="material-symbols-outlined text-3xl text-[#849495] group-hover:text-[#00f5ff] transition-colors mb-6">{c.i}</span>
               <h3 className="font-headline font-black text-white text-sm tracking-wider uppercase mb-2">{c.t}</h3>
               <p className="font-body text-xs text-[#849495] leading-relaxed">{c.d}</p>
            </div>
          ))}
        </section>

        <section className="max-w-4xl">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h3 className="text-2xl font-headline font-black uppercase text-white tracking-tight">Glossary of Terminology</h3>
              <p className="text-[10px] uppercase font-headline font-bold tracking-widest text-[#849495] mt-1">Understanding ScoutAI Metrics (For Layman Operations)</p>
            </div>
          </div>

          <div className="space-y-2">
            <GlossaryItem 
              term="Expected Goals (xG) & Expected Assists (xA)" 
              short="Probabilitas Penyelesaian Peluang"
              definition="Bayangkan sebuah mesin menghitung ribuan tembakan serupa dari posisi yang sama di lapangan sepanjang sejarah. xG adalah angka peluang (0 hingga 1) bahwa tembakan tersebut akan berbuah gol. Jika nilai xG seorang pemain tinggi namun gol aslinya rendah, itu menunjukkan pemain tersebut sangat pandai mencari posisi tetapi sedang dilanda nasib buruk (kurang beruntung), BUKAN karena dia pemain yang buruk." 
            />
            <GlossaryItem 
              term="Value Gap (Market Discrepancy)" 
              short="Selisih Valuasi Cerdas"
              definition="Perbedaan persentase antara Harga Pasar Publik (dari sumber seperti Transfermarkt) dengan Valuasi Prediksi AI tingkat tinggi milik ScoutVision. Saat Value Gap menunjukkan nilai '+35%', itu artinya pemain tersebut saat ini dijual terlalu murah dan merupakan permata tersembunyi (Undervalued) di pasaran." 
            />
            <GlossaryItem 
              term="Project Doppelgänger (KNN Engine)" 
              short="Algoritma Kloning DNA Pemain"
              definition="Menggunakan algoritma matematika K-Nearest Neighbors (KNN). Fitur ini membaca ratusan atribut seorang superstar (misal: gaya lari, akurasi umpan, stamina) dan menelusuri 30.000 pemain di dunia untuk mencari pemain muda tanpa nama yang memiliki DNA statistik identik hingga kecocokan >95%. Ini adalah metode 'Moneyball' sejati untuk mengganti pemain mahal dengan pemain murah yang kemampuannya sama." 
            />
            <GlossaryItem 
              term="Alpha-Scoring (Capability Map)" 
              short="Sistem Penilaian Mutlak Radar"
              definition="Algoritma pemeringkatan eksklusif AI kami. Tidak seperti game konvensional (seperti EA FC/FIFA) yang memberikan rating 'Overall 88', Alpha-Scoring adalah diagram pergerakan dinamis (Radar) yang menimbang seberapa 'Lethal' (mematikan) tindakan seorang pemain digabungkan dengan IQ Bertahannya dalam radius taktis sesungguhnya." 
            />
            <GlossaryItem 
              term="Multi-Layer Perceptron (Neural Cortex V3)" 
              short="Otak Deep Learning Aplikasi"
              definition="Model jaringan saraf tiruan (Deep Learning) canggih yang kami gunakan di balik layar, meniru cara otak kiri manusia mengevaluasi aset. Ia tidak hanya menebak harga pemain, melainkan mengekstrak 'Value Drivers' heursitik (Faktor Penentu Harga) agar Manajer Sepak Bola (atau pengguna) dapat mengetahui persis mengapa nilai jual pemain tersebut meroket atau anjlok." 
            />
            <GlossaryItem 
              term="Momentum Shift (Velocity)" 
              short="Percepatan Peningkatan Kualitas Ekstrim"
              definition="Ditemukan di Hub Momentum. Metrik ini melacak pemain muda (Umur < 21) yang harga AI-nya (Valuasi Intrinsik) tiba-tiba meroket tajam pesat dalam hitungan minggu akibat lonjakan performa yang anomali di liga mereka. Sangat berguna untuk mendeteksi 'Wonderkid' sebelum tim raksasa Eropa menyadarinya." 
            />
          </div>
        </section>

        <div className="mt-16 bg-[#16181b] border border-[#ffffff0a] p-10 text-center relative overflow-hidden">
           <div className="absolute top-0 left-0 w-2 h-full bg-[#2ae500]"></div>
           <h3 className="font-headline font-black text-xl uppercase tracking-widest text-[#2ae500] mb-3">SISTEM KAMI TERLALU RUMIT?</h3>
           <p className="font-body text-sm text-[#849495] mb-8 max-w-xl mx-auto">
             Jangan khawatir. Seluruh analisis tingkat tinggi di ScoutVision dirancang agar AI melakukan pekerjaan kalkulasi brutalnya, sementara Anda di kursi Manajer hanya perlu membaca konklusinya: **"Rekrut pemain ini sekarang sebelum harganya naik!"**
           </p>
           <button className="bg-[#1e2024] hover:bg-white text-white hover:text-[#111318] hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] font-headline font-black text-xs tracking-[0.2em] uppercase px-10 py-5 transition-all border border-[#ffffff1a]">
             JADWALKAN DEMONSTRASI LANGSUNG
           </button>
        </div>
      </main>
    </div>
  );
}
