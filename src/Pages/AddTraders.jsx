import React from 'react';

const AddTrader = () => {
  return (
    <div className="max-w-4xl mx-auto mt-10 p-8 bg-slate-50 rounded-xl shadow-lg border border-slate-200">
      {/* Header Section */}
      <div className="mb-8 border-b border-slate-200 pb-4">
        <h2 className="text-2xl font-bold text-slate-800 uppercase tracking-tight">Add New Trader</h2>
        <p className="text-slate-500 text-sm">Please provide the trader's official details and financial starting point.</p>
      </div>

      <form className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Trader Name */}
          <div className="flex flex-col">
            <label className="text-xs font-bold uppercase text-slate-600 mb-1 ml-1">Trader Name</label>
            <input 
              type="text" 
              placeholder="e.g. Malik Traders"
              className="px-4 py-3 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition duration-200 text-slate-800 shadow-sm"
            />
          </div>

          {/* Trader Phone Number */}
          <div className="flex flex-col">
            <label className="text-xs font-bold uppercase text-slate-600 mb-1 ml-1">Trader Phone Number</label>
            <input 
              type="tel" 
              placeholder="03xx-xxxxxxx"
              className="px-4 py-3 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition duration-200 text-slate-800 shadow-sm"
            />
          </div>

          {/* Trader Address */}
          <div className="flex flex-col md:col-span-2">
            <label className="text-xs font-bold uppercase text-slate-600 mb-1 ml-1">Trader Address</label>
            <textarea 
              rows="3"
              placeholder="Enter complete business address"
              className="px-4 py-3 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition duration-200 text-slate-800 shadow-sm"
            ></textarea>
          </div>

          {/* Opening Balance */}
          <div className="flex flex-col">
            <label className="text-xs font-bold uppercase text-slate-600 mb-1 ml-1">Opening Balance</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <span className="text-slate-500 font-semibold">PKR</span>
              </div>
              <input 
                type="number" 
                placeholder="0.00"
                className="w-full pl-14 pr-4 py-3 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition duration-200 text-slate-800 shadow-sm"
              />
            </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex items-center justify-end space-x-3 pt-8 border-t border-slate-200">
          <button 
            type="button" 
            className="px-6 py-2.5 text-slate-500 font-bold hover:bg-slate-200 rounded-xl transition duration-200 text-sm"
          >
            DISCARD
          </button>
          <button 
            type="submit" 
            className="px-10 py-2.5 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 shadow-lg shadow-emerald-200 transform hover:-translate-y-0.5 transition duration-200 text-sm"
          >
            SAVE TRADER
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTrader;