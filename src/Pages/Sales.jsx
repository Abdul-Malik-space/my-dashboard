import React from "react";
const SaleEntry = () => (
  <div className="bg-white rounded-[2rem] p-8 shadow-xl border border-slate-100">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="space-y-2">
        <label className="text-[11px] font-black text-blue-600 uppercase tracking-widest">Customer Name</label>
        <input type="text" placeholder="Search Client..." className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 font-bold" />
      </div>
      <div className="space-y-2">
        <label className="text-[11px] font-black text-blue-600 uppercase tracking-widest">Invoice Number</label>
        <input type="text" placeholder="INV-2024-001" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 font-mono font-bold" />
      </div>
      <div className="md:col-span-2 grid grid-cols-3 gap-6 bg-blue-50 p-6 rounded-2xl">
        <div><p className="text-[10px] font-bold text-blue-400 uppercase">Total Amount</p><input type="number" className="bg-transparent text-2xl font-black text-slate-800 outline-none w-full" placeholder="0.00" /></div>
        <div><p className="text-[10px] font-bold text-blue-400 uppercase">Received</p><input type="number" className="bg-transparent text-2xl font-black text-slate-800 outline-none w-full" placeholder="0.00" /></div>
        <div><p className="text-[10px] font-bold text-blue-400 uppercase">Balance</p><p className="text-2xl font-black text-red-500">0.00</p></div>
      </div>
    </div>
  </div>
);

export default SaleEntry;