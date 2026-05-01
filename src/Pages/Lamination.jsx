import React, { useState } from 'react';

const LaminationForm = () => {
  const [side, setSide] = useState('1');

  return (
    <div className="bg-[#f8fafc] min-h-screen p-6">
      <div className="max-w-5xl mx-auto">
        
        {/* Header: Clean & Simple */}
        <div className="flex justify-between items-end mb-8 border-b border-slate-200 pb-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Lamination Entry</h1>
            <p className="text-slate-500 text-sm">Fill in the details to record the process</p>
          </div>
          <div className="flex gap-2 bg-slate-200/50 p-1 rounded-md">
            {['Daily', 'Weekly', 'Monthly'].map((tab) => (
              <button key={tab} className={`px-4 py-1.5 text-xs font-semibold rounded ${tab === 'Daily' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500'}`}>
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg shadow-sm">
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
              
              {/* Product Selection */}
              <div className="space-y-2 md:col-span-2">
                <label className="text-[13px] font-bold text-slate-600 uppercase tracking-tight">Product Selection</label>
                <div className="flex flex-wrap gap-2 p-3 border border-slate-200 rounded-md bg-slate-50/30">
                  <select className="bg-transparent outline-none text-slate-700 min-w-[200px]">
                    <option>Search and Select Product...</option>
                    <option>Lamination Film 30mic</option>
                  </select>
                  <div className="flex gap-1">
                    <span className="bg-slate-800 text-white px-2 py-1 rounded text-xs flex items-center gap-2">
                      Product A <button className="hover:text-red-300">×</button>
                    </span>
                  </div>
                </div>
              </div>

              {/* Quantity */}
              <div className="space-y-2">
                <label className="text-[13px] font-bold text-slate-600 uppercase">Total Quantity</label>
                <input 
                  type="number" 
                  className="w-full border-b-2 border-slate-200 py-2 outline-none focus:border-blue-500 transition-colors text-lg" 
                  placeholder="Enter amount..." 
                />
              </div>

              {/* Rates */}
              <div className="space-y-2">
                <label className="text-[13px] font-bold text-slate-600 uppercase">Rate Per Unit</label>
                <div className="relative">
                  <span className="absolute left-0 top-2 text-slate-400">$</span>
                  <input 
                    type="number" 
                    className="w-full border-b-2 border-slate-200 py-2 pl-4 outline-none focus:border-blue-500 transition-colors text-lg" 
                    placeholder="0.00" 
                  />
                </div>
              </div>

              {/* Lamination Side - Simple Radio Style */}
              <div className="space-y-4">
                <label className="text-[13px] font-bold text-slate-600 uppercase">Lamination Type</label>
                <div className="flex gap-6">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="radio" name="side" checked={side === '1'} onChange={() => setSide('1')} className="w-4 h-4 accent-blue-600" />
                    <span className={`text-sm font-medium ${side === '1' ? 'text-blue-600' : 'text-slate-500'}`}>Single Side</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="radio" name="side" checked={side === '2'} onChange={() => setSide('2')} className="w-4 h-4 accent-blue-600" />
                    <span className={`text-sm font-medium ${side === '2' ? 'text-blue-600' : 'text-slate-500'}`}>Double Side</span>
                  </label>
                </div>
              </div>

              {/* Employee */}
              <div className="space-y-2">
                <label className="text-[13px] font-bold text-slate-600 uppercase">Assigned Employee</label>
                <select className="w-full border-b-2 border-slate-200 py-2 outline-none focus:border-blue-500 bg-transparent">
                  <option>Select from list</option>
                  <option>Ahmad Raza</option>
                  <option>Usman Khan</option>
                </select>
              </div>

            </div>
          </div>

          {/* Bottom Action Bar */}
          <div className="bg-slate-50 px-8 py-4 flex justify-between items-center rounded-b-lg border-t border-slate-200">
            <button className="text-slate-400 hover:text-slate-600 text-sm font-semibold transition-colors">Clear Form</button>
            <div className="flex gap-4">
              <button className="px-6 py-2 border border-slate-300 text-slate-600 rounded font-semibold text-sm hover:bg-slate-100 transition-all">Cancel</button>
              <button className="px-10 py-2 bg-blue-600 text-white rounded font-bold text-sm hover:bg-blue-700 shadow-sm active:scale-95 transition-all">
                Save Entry
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LaminationForm;