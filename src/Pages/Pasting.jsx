import React, { useState } from 'react';

const PastingEntry = () => {
  const [side, setSide] = useState('1');

  return (
    <div className="min-h-screen bg-[#f4f7f6] p-4 md:p-12">
      <div className="max-w-4xl mx-auto">
        
        {/* Elegant Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="relative">
            <h1 className="text-5xl font-black text-slate-800 tracking-tighter">
              Pasting <span className="text-emerald-500 text-3xl block md:inline md:ml-2 italic font-light">Unit</span>
            </h1>
            <div className="absolute -bottom-2 left-0 w-20 h-1.5 bg-emerald-400 rounded-full"></div>
          </div>

          <div className="flex bg-white shadow-sm border border-slate-200 p-1.5 rounded-2xl">
            {['Daily', 'Weekly', 'Monthly'].map((period) => (
              <button 
                key={period}
                className={`px-6 py-2 text-[10px] font-bold uppercase tracking-widest rounded-xl transition-all ${period === 'Daily' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200' : 'text-slate-400 hover:bg-slate-50'}`}
              >
                {period}
              </button>
            ))}
          </div>
        </div>

        {/* Main Glassmorphism Card */}
        <div className="bg-white/80 backdrop-blur-md rounded-[2.5rem] shadow-xl shadow-emerald-900/5 border border-white overflow-hidden">
          <div className="p-10 space-y-12">
            
            {/* Row 1: Product Selection & Employee */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-4">
                <label className="text-xs font-bold text-emerald-700 uppercase tracking-widest ml-1">Select Finished Product</label>
                <div className="relative">
                  <select className="w-full bg-white border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-emerald-400 transition-all text-slate-700 font-semibold appearance-none shadow-sm">
                    <option>Choose Product...</option>
                    <option>Luxury Paper Bag</option>
                    <option>Folding Carton</option>
                  </select>
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 text-emerald-500">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M7 7l3-3 3 3m0 6l-3 3-3-3" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-xs font-bold text-emerald-700 uppercase tracking-widest ml-1">Handled By</label>
                <select className="w-full bg-white border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-emerald-400 transition-all text-slate-700 font-semibold shadow-sm">
                  <option>Select Employee...</option>
                  <option>Zubair Ahmed</option>
                  <option>Hamza Ali</option>
                </select>
              </div>
            </div>

            {/* Row 2: Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 bg-emerald-50/50 p-8 rounded-[2rem] border border-emerald-100/50">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Pieces</label>
                <input type="number" placeholder="0" className="w-full bg-transparent border-b-2 border-emerald-200 py-2 outline-none focus:border-emerald-500 text-3xl font-bold text-slate-800" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Pasting Rate</label>
                <input type="number" placeholder="0.00" className="w-full bg-transparent border-b-2 border-emerald-200 py-2 outline-none focus:border-emerald-500 text-3xl font-bold text-slate-800" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Adhesive Type</label>
                <select className="w-full bg-transparent border-b-2 border-emerald-200 py-2 outline-none focus:border-emerald-500 font-semibold text-slate-600">
                  <option>Hot Glue</option>
                  <option>Cold Glue</option>
                  <option>Double Tape</option>
                </select>
              </div>
            </div>

            {/* Row 3: Pasting Sides Selection */}
            <div className="space-y-6">
              <label className="text-xs font-bold text-emerald-700 uppercase tracking-widest ml-1">Pasting Sides Configuration</label>
              <div className="flex flex-col md:flex-row gap-4">
                <button 
                  onClick={() => setSide('1')}
                  className={`flex-1 group relative p-6 rounded-2xl border-2 transition-all overflow-hidden ${side === '1' ? 'border-emerald-500 bg-emerald-50 shadow-inner' : 'border-slate-100 bg-white'}`}
                >
                  <div className="flex items-center gap-4 relative z-10">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${side === '1' ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400'}`}>
                      <span className="font-bold text-sm underline">1</span>
                    </div>
                    <div className="text-left">
                      <p className={`font-bold text-sm ${side === '1' ? 'text-emerald-900' : 'text-slate-500'}`}>Single Side Pasting</p>
                      <p className="text-[9px] text-slate-400 uppercase font-medium">Standard flap seal</p>
                    </div>
                  </div>
                  {side === '1' && <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/10 rounded-bl-full animate-pulse"></div>}
                </button>

                <button 
                  onClick={() => setSide('2')}
                  className={`flex-1 group relative p-6 rounded-2xl border-2 transition-all overflow-hidden ${side === '2' ? 'border-emerald-500 bg-emerald-50 shadow-inner' : 'border-slate-100 bg-white'}`}
                >
                  <div className="flex items-center gap-4 relative z-10">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${side === '2' ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400'}`}>
                      <span className="font-bold text-sm underline underline-offset-2">2</span>
                    </div>
                    <div className="text-left">
                      <p className={`font-bold text-sm ${side === '2' ? 'text-emerald-900' : 'text-slate-500'}`}>Double Side Pasting</p>
                      <p className="text-[9px] text-slate-400 uppercase font-medium">Reinforced joints</p>
                    </div>
                  </div>
                  {side === '2' && <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/10 rounded-bl-full animate-pulse"></div>}
                </button>
              </div>
            </div>

          </div>

          {/* Action Bar */}
          <div className="bg-slate-50 p-8 flex flex-col md:flex-row justify-between items-center gap-6 border-t border-slate-100">
             <div className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.3em]">Precision in every bond</div>
             <div className="flex gap-4 w-full md:w-auto">
                <button className="flex-1 md:flex-none px-10 py-4 text-slate-400 font-bold text-xs uppercase tracking-widest hover:text-emerald-600 transition-all">Reset Form</button>
                <button className="flex-1 md:flex-none px-14 py-4 bg-slate-800 text-white font-bold text-xs uppercase tracking-widest rounded-2xl hover:bg-emerald-600 shadow-xl shadow-slate-200 transition-all active:scale-95">
                  Complete Entry
                </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PastingEntry;