import React, { useState } from 'react';

const DieCuttingEntry = () => {
  const [side, setSide] = useState('1');

  return (
    <div className="min-h-screen bg-[#fcfcfd] p-4 md:p-10 font-sans">
      <div className="max-w-5xl mx-auto">
        
        {/* Header Section with Elegant Typography */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6 border-b border-slate-200 pb-6">
          <div className="text-center md:text-left">
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tighter uppercase italic">
              Die <span className="text-indigo-600">Cutting</span> Process
            </h1>
            <p className="text-slate-400 font-medium tracking-widest text-xs mt-1">INDUSTRIAL PRECISION LOG</p>
          </div>
          
          <div className="inline-flex bg-slate-100 p-1 rounded-xl shadow-inner border border-slate-200">
            {['Daily', 'Weekly', 'Monthly'].map((period) => (
              <button 
                key={period}
                className={`px-6 py-2 text-xs font-black uppercase tracking-widest rounded-lg transition-all ${period === 'Daily' ? 'bg-white text-indigo-600 shadow-md' : 'text-slate-400 hover:text-slate-600'}`}
              >
                {period}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-[2rem] shadow-2xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
          <div className="p-8 md:p-12 space-y-10">
            
            {/* Row 1: Product & Employee */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-3">
                <label className="text-[11px] font-black text-indigo-900/40 uppercase tracking-[0.3em] block ml-1">Product Selection</label>
                <div className="relative group">
                  <select className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-indigo-500 focus:bg-white transition-all text-slate-700 font-bold appearance-none cursor-pointer">
                    <option>Select Product(s)...</option>
                    <option>Corrugated Box XL</option>
                    <option>Gift Box Sleeve</option>
                  </select>
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[11px] font-black text-indigo-900/40 uppercase tracking-[0.3em] block ml-1">Operator / Employee</label>
                <select className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-indigo-500 focus:bg-white font-bold text-slate-700 appearance-none cursor-pointer">
                  <option>Assign Employee...</option>
                  <option>M. Naveed</option>
                  <option>Sajid Ali</option>
                </select>
              </div>
            </div>

            {/* Row 2: Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              <div className="space-y-3">
                <label className="text-[11px] font-black text-indigo-900/40 uppercase tracking-[0.3em] block ml-1">Cutting Quantity</label>
                <input type="number" placeholder="0000" className="w-full bg-white border-b-4 border-slate-100 py-3 px-2 outline-none focus:border-indigo-500 transition-all text-3xl font-black text-slate-800 placeholder:text-slate-100" />
              </div>
              <div className="space-y-3">
                <label className="text-[11px] font-black text-indigo-900/40 uppercase tracking-[0.3em] block ml-1">Rate Per Die</label>
                <div className="relative">
                  <span className="absolute left-0 top-3 text-2xl font-black text-slate-300">$</span>
                  <input type="number" placeholder="0.00" className="w-full bg-white border-b-4 border-slate-100 py-3 pl-6 outline-none focus:border-indigo-500 transition-all text-3xl font-black text-slate-800 placeholder:text-slate-100" />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[11px] font-black text-indigo-900/40 uppercase tracking-[0.3em] block ml-1">Machine Pressure (PSI)</label>
                <input type="text" placeholder="Optional" className="w-full bg-white border-b-4 border-slate-100 py-3 px-2 outline-none focus:border-indigo-500 transition-all text-xl font-bold text-slate-600" />
              </div>
            </div>

            {/* Row 3: Die Type Selection (Custom Style) */}
            <div className="space-y-6">
              <label className="text-[11px] font-black text-indigo-900/40 uppercase tracking-[0.3em] block ml-1">Die Selection Type</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div 
                  onClick={() => setSide('1')}
                  className={`cursor-pointer p-6 rounded-3xl border-2 transition-all flex items-center justify-between ${side === '1' ? 'border-indigo-600 bg-indigo-50/30 ring-4 ring-indigo-50' : 'border-slate-100 bg-slate-50 opacity-60'}`}
                >
                  <div className="flex items-center gap-5">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xl ${side === '1' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-200 text-slate-400'}`}>1</div>
                    <div>
                      <p className="font-black text-slate-800 uppercase tracking-tight">Single Side Die</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Standard Cutting</p>
                    </div>
                  </div>
                  {side === '1' && <div className="h-4 w-4 bg-indigo-600 rounded-full border-4 border-white shadow-sm"></div>}
                </div>

                <div 
                  onClick={() => setSide('2')}
                  className={`cursor-pointer p-6 rounded-3xl border-2 transition-all flex items-center justify-between ${side === '2' ? 'border-indigo-600 bg-indigo-50/30 ring-4 ring-indigo-50' : 'border-slate-100 bg-slate-50 opacity-60'}`}
                >
                  <div className="flex items-center gap-5">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xl ${side === '2' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-200 text-slate-400'}`}>2</div>
                    <div>
                      <p className="font-black text-slate-800 uppercase tracking-tight">Double Side Die</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Complex Creasing</p>
                    </div>
                  </div>
                  {side === '2' && <div className="h-4 w-4 bg-indigo-600 rounded-full border-4 border-white shadow-sm"></div>}
                </div>
              </div>
            </div>

          </div>

          {/* Action Footer */}
          <div className="bg-slate-900 p-8 md:p-10 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em]">System ready for entry</p>
            </div>
            <div className="flex gap-4 w-full md:w-auto">
              <button className="flex-1 md:flex-none px-8 py-4 text-slate-400 font-black text-xs uppercase tracking-widest hover:text-white transition-all">Clear</button>
              <button className="flex-1 md:flex-none px-12 py-4 bg-indigo-500 text-white font-black text-xs uppercase tracking-widest rounded-xl hover:bg-indigo-400 hover:-translate-y-1 active:translate-y-0 shadow-xl shadow-indigo-500/20 transition-all">
                Submit Record
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DieCuttingEntry;