import React, { useState } from 'react';

const ReadyProductEntry = () => {
  return (
    <div className="min-h-screen bg-[#fafafa] p-4 md:p-12">
      <div className="max-w-5xl mx-auto">
        
        {/* Modern Header with Status Badge */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="h-2 w-10 bg-amber-500 rounded-full"></div>
              <span className="text-amber-600 font-black text-xs uppercase tracking-[0.3em]">Stock Management</span>
            </div>
            <h1 className="text-4xl font-black text-slate-800 tracking-tight">Ready <span className="text-slate-400 font-light">Inventory</span></h1>
          </div>
          
          <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="text-right">
              <p className="text-[10px] font-bold text-slate-400 uppercase">Total Ready Stock</p>
              <p className="text-xl font-black text-slate-800">24,500 <span className="text-xs text-slate-400">units</span></p>
            </div>
            <div className="h-10 w-[2px] bg-slate-100"></div>
            <div className="bg-amber-100 p-2 rounded-xl text-amber-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
          <div className="p-8 md:p-12 space-y-10">
            
            {/* Row 1: Product & Process Origin */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-3">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Product Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. Premium Perfume Box" 
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-amber-500 focus:bg-white transition-all font-bold text-slate-700" 
                />
              </div>

              <div className="space-y-3">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Final Process Applied</label>
                <div className="flex flex-wrap gap-2">
                  {['UV Coating', 'Die Cutting', 'Pasting', 'Embossing'].map((tag) => (
                    <button key={tag} className="px-4 py-2 rounded-xl border-2 border-slate-100 text-[10px] font-bold text-slate-500 hover:border-amber-400 hover:text-amber-600 transition-all uppercase">
                      + {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Row 2: Final Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8 bg-slate-50 rounded-[2rem] border border-slate-100">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Finished Quantity</label>
                <input type="number" placeholder="0" className="w-full bg-transparent border-b-2 border-slate-200 py-2 outline-none focus:border-amber-500 text-3xl font-black text-slate-800" />
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Warehouse Location</label>
                <select className="w-full bg-transparent border-b-2 border-slate-200 py-3 outline-none focus:border-amber-500 font-bold text-slate-600">
                  <option>Main Store</option>
                  <option>Finished Goods Area</option>
                  <option>Dispatch Floor</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Quality Status</label>
                <div className="flex items-center gap-2 py-3">
                  <span className="h-3 w-3 bg-green-500 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.5)]"></span>
                  <span className="text-sm font-black text-slate-700 uppercase">QC Passed</span>
                </div>
              </div>
            </div>

            {/* Row 3: Packaging Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-3">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Packaging Info (Cartons/Bundles)</label>
                <input type="text" placeholder="e.g. 50 Cartons, 200pcs each" className="w-full bg-white border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-amber-500 font-bold text-slate-600" />
              </div>
              
              <div className="space-y-3">
                <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Assigned Employee (Packing)</label>
                <select className="w-full bg-white border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-amber-500 font-bold text-slate-700">
                  <option>Select Employee...</option>
                  <option>Rashid Khan</option>
                  <option>M. Salman</option>
                </select>
              </div>
            </div>

          </div>

          {/* Action Footer */}
          <div className="bg-slate-900 p-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-white/30 text-[10px] font-bold uppercase tracking-[0.4em] text-center md:text-left">
              Finalize Inventory Record
            </div>
            <div className="flex gap-4 w-full md:w-auto">
              <button className="flex-1 md:flex-none px-10 py-4 text-slate-400 font-bold text-xs uppercase tracking-widest hover:text-white transition-all">Reset</button>
              <button className="flex-1 md:flex-none px-14 py-4 bg-amber-500 text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-amber-400 shadow-xl shadow-amber-500/20 transition-all active:scale-95">
                Add to Stock
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReadyProductEntry;