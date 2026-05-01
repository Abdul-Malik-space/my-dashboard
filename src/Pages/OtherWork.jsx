import React, { useState } from 'react';

const OtherWorkEntry = () => {
  return (
    <div className="min-h-screen bg-[#fcfcfd] p-6 md:p-12">
      <div className="max-w-5xl mx-auto">
        
        {/* Modern & Bold Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6 border-b-2 border-slate-100 pb-6">
          <div className="space-y-1">
            <span className="text-orange-500 font-black text-xs uppercase tracking-[0.4em]">Miscellaneous</span>
            <h1 className="text-5xl font-black text-slate-900 tracking-tight">
              Other <span className="text-slate-400 font-light italic">Work</span>
            </h1>
          </div>
          
          <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
            {['Daily', 'Weekly', 'Monthly'].map((t) => (
              <button key={t} className={`px-5 py-2 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all ${t === 'Daily' ? 'bg-white text-orange-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Content Card */}
        <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          <div className="p-8 md:p-12 space-y-10">
            
            {/* Main Info Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-3">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Item Name / Service</label>
                <input 
                  type="text" 
                  placeholder="e.g. Graphic Designing, Transportation" 
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-orange-400 focus:bg-white transition-all font-bold text-slate-700" 
                />
              </div>

              <div className="space-y-3">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Vendor / Provider</label>
                <div className="relative">
                  <select className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-orange-400 focus:bg-white transition-all font-bold text-slate-700 appearance-none">
                    <option>Select Vendor...</option>
                    <option>External Press Ltd</option>
                    <option>Local Courier Service</option>
                  </select>
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 text-orange-500 pointer-events-none">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 3a1 1 0 01.707.293l3 3a1 1 0 01-1.414 1.414L10 5.414 7.707 7.707a1 1 0 01-1.414-1.414l3-3A1 1 0 0110 3zm-3.707 9.293a1 1 0 011.414 0L10 14.586l2.293-2.293a1 1 0 011.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Cost & Payment Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8 bg-orange-50/30 rounded-3xl border border-orange-100/50">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-orange-700/60 uppercase tracking-widest">Total Cost</label>
                <div className="relative">
                  <span className="absolute left-0 top-2 text-2xl font-black text-orange-300">₨</span>
                  <input type="number" placeholder="0" className="w-full bg-transparent border-b-2 border-orange-200 py-2 pl-8 outline-none focus:border-orange-500 text-3xl font-black text-slate-800" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-orange-700/60 uppercase tracking-widest">Payment Status</label>
                <select className="w-full bg-transparent border-b-2 border-orange-200 py-4 outline-none focus:border-orange-500 font-bold text-slate-700">
                  <option>Pending</option>
                  <option>Paid</option>
                  <option>Partial</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-orange-700/60 uppercase tracking-widest">Due Date</label>
                <input type="date" className="w-full bg-transparent border-b-2 border-orange-200 py-3 outline-none focus:border-orange-500 font-bold text-slate-700" />
              </div>
            </div>

            {/* Work Description (Important addition) */}
            <div className="space-y-3">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Work Description / Remarks</label>
              <textarea 
                rows="3" 
                placeholder="Enter details about the work performed..." 
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-orange-400 focus:bg-white transition-all font-medium text-slate-600 resize-none"
              ></textarea>
            </div>

          </div>

          {/* Action Footer */}
          <div className="bg-slate-900 p-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
              </div>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest max-w-[200px]">General expenses and external services log</p>
            </div>
            <div className="flex gap-4 w-full md:w-auto">
              <button className="flex-1 md:flex-none px-10 py-4 text-slate-500 font-bold text-xs uppercase tracking-widest hover:text-white transition-all">Cancel</button>
              <button className="flex-1 md:flex-none px-14 py-4 bg-orange-600 text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-orange-500 shadow-xl shadow-orange-500/20 transition-all active:scale-95">
                Save Record
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OtherWorkEntry;