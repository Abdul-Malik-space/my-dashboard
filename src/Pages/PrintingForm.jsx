import React, { useState } from 'react';

const PrintingEntry = () => {
  const [side, setSide] = useState('1-side');

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="bg-blue-600 p-3 rounded-xl text-white shadow-lg shadow-blue-100">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0 1 10.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0 .229 1.223c.064.341.021.698-.128 1.012a2.023 2.023 0 0 1-.883.918H7.123a2.023 2.023 0 0 1-.883-.918 2.025 2.025 0 0 1-.128-1.012L6.34 18m11.32 0H6.34" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Printing Process</h1>
            <p className="text-slate-500 text-sm font-medium">Record daily printing production details</p>
          </div>
        </div>

        {/* View Toggles */}
        <div className="flex bg-slate-100 p-1.5 rounded-xl border border-slate-200">
          {['Daily View', 'Weekly', 'Monthly'].map((item) => (
            <button 
              key={item}
              className={`px-5 py-2 text-xs font-bold rounded-lg transition-all ${item === 'Daily View' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Main Form Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-100 overflow-hidden">
        <div className="p-8 space-y-10">
          
          {/* Row 1: Product Selection */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 space-y-3">
              <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Select Products (One or Many)</label>
              <div className="flex flex-wrap gap-2 p-2 min-h-[58px] bg-slate-50 border-2 border-slate-100 rounded-2xl focus-within:border-blue-500 transition-all">
                <select className="bg-transparent outline-none p-2 text-slate-700 flex-grow font-medium">
                  <option value="">Search product...</option>
                  <option>Art Card 300gsm</option>
                  <option>Offset Paper 80gsm</option>
                </select>
                <div className="flex gap-2">
                  <span className="bg-blue-50 text-blue-700 px-3 py-2 rounded-xl text-xs font-bold border border-blue-100 flex items-center gap-2">
                    Art Card <button className="text-blue-400 hover:text-red-500">×</button>
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Assigned Employee</label>
              <select className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 outline-none focus:border-blue-500 font-bold text-slate-700 appearance-none">
                <option>Choose Employee...</option>
                <option>Kamran Shehzad</option>
                <option>Arsalan Ijaz</option>
              </select>
            </div>
          </div>

          {/* Row 2: Stats & Details */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="space-y-3">
              <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Total Quantity</label>
              <input type="number" placeholder="0" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 outline-none focus:border-blue-500 text-xl font-black text-slate-800" />
            </div>
            <div className="space-y-3">
              <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Unit Rate</label>
              <div className="relative">
                <span className="absolute left-4 top-4 font-bold text-slate-400">$</span>
                <input type="number" placeholder="0.00" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 pl-8 outline-none focus:border-blue-500 text-xl font-black text-slate-800" />
              </div>
            </div>
            {/* اضافی ضروری چیزیں: Machine Name & Paper Size */}
            <div className="space-y-3">
              <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Machine</label>
              <select className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 outline-none focus:border-blue-500 font-bold">
                <option>Machine 01</option>
                <option>Machine 02</option>
              </select>
            </div>
            <div className="space-y-3">
              <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Paper Size</label>
              <input type="text" placeholder="e.g. 18x23" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 outline-none focus:border-blue-500 font-bold" />
            </div>
          </div>

          {/* Row 3: Side Selection */}
          <div className="space-y-4">
            <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Printing Sides</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button 
                onClick={() => setSide('1-side')}
                className={`flex items-center justify-between p-6 rounded-2xl border-2 transition-all ${side === '1-side' ? 'border-blue-600 bg-blue-50/50 shadow-md shadow-blue-50' : 'border-slate-100 bg-slate-50'}`}
              >
                <div className="flex items-center gap-4">
                   <div className={`p-3 rounded-lg ${side === '1-side' ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500'}`}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 12h14" strokeWidth="2" strokeLinecap="round"/></svg>
                   </div>
                   <div className="text-left">
                     <p className={`font-black text-sm ${side === '1-side' ? 'text-blue-800' : 'text-slate-600'}`}>SINGLE SIDE</p>
                     <p className="text-[10px] text-slate-400 font-bold uppercase">Front printing only</p>
                   </div>
                </div>
                {side === '1-side' && <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center text-white text-[10px]">✓</div>}
              </button>

              <button 
                onClick={() => setSide('2-side')}
                className={`flex items-center justify-between p-6 rounded-2xl border-2 transition-all ${side === '2-side' ? 'border-blue-600 bg-blue-50/50 shadow-md shadow-blue-50' : 'border-slate-100 bg-slate-50'}`}
              >
                <div className="flex items-center gap-4">
                   <div className={`p-3 rounded-lg ${side === '2-side' ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500'}`}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 9h14M5 15h14" strokeWidth="2" strokeLinecap="round"/></svg>
                   </div>
                   <div className="text-left">
                     <p className={`font-black text-sm ${side === '2-side' ? 'text-blue-800' : 'text-slate-600'}`}>DOUBLE SIDE</p>
                     <p className="text-[10px] text-slate-400 font-bold uppercase">Front & back printing</p>
                   </div>
                </div>
                {side === '2-side' && <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center text-white text-[10px]">✓</div>}
              </button>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-8 bg-slate-50/80 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
           <p className="text-slate-400 text-xs font-bold uppercase">Ensure all fields are filled before saving</p>
           <div className="flex gap-4 w-full md:w-auto">
             <button className="flex-1 md:flex-none px-8 py-4 text-slate-500 font-black text-xs uppercase tracking-widest hover:bg-slate-200 rounded-2xl transition-all">Reset</button>
             <button className="flex-1 md:flex-none px-12 py-4 bg-blue-600 text-white font-black text-xs uppercase tracking-widest rounded-2xl shadow-xl shadow-blue-200 hover:bg-blue-700 hover:-translate-y-1 transition-all active:scale-95">
               Submit Printing Data
             </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default PrintingEntry;