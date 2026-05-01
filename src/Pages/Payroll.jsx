import React from "react";
const PayrollEntry = () => (
  <div className="bg-white rounded-[2rem] p-8 shadow-xl border border-slate-100">
    <div className="flex justify-between items-center mb-6">
      <h2 className="text-xl font-black text-slate-800">Monthly Payroll</h2>
      <span className="bg-violet-100 text-violet-700 px-4 py-1 rounded-full text-xs font-bold uppercase">Processing Mode</span>
    </div>
    <div className="space-y-4">
      {/* Table style for multiple employees */}
      <div className="grid grid-cols-5 gap-4 text-[10px] font-black text-slate-400 uppercase tracking-widest px-4">
        <span>Employee</span><span>Salary</span><span>Bonus</span><span>Deduction</span><span>Net Pay</span>
      </div>
      <div className="bg-slate-50 p-4 rounded-2xl grid grid-cols-5 gap-4 items-center">
        <span className="font-bold">M. Naveed</span>
        <span className="font-bold">₨ 45,000</span>
        <input type="number" className="bg-white border border-slate-200 rounded-lg p-1 w-20 px-2" placeholder="0" />
        <input type="number" className="bg-white border border-slate-200 rounded-lg p-1 w-20 px-2 text-red-500" placeholder="0" />
        <span className="font-black text-violet-700">₨ 45,000</span>
      </div>
    </div>
  </div>
);

export default PayrollEntry;