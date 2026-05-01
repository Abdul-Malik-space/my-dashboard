import React from "react";
import { TrendingUp, TrendingDown, Wallet, Landmark } from "lucide-react";

export default function AccountsPro() {
  const cash = 124500;
  const bank = 890000;
  const total = cash + bank;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-slate-100 p-6 md:p-10">
      <div className="max-w-5xl mx-auto space-y-6">

        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-slate-800">Accounts Overview</h1>
          <span className="text-xs text-slate-400">Updated just now</span>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Cash */}
          <div className="bg-emerald-600 text-white p-6 rounded-3xl shadow-xl hover:scale-105 transition">
            <div className="flex justify-between items-center mb-4">
              <p className="text-xs uppercase opacity-80">Cash in Hand</p>
              <Wallet />
            </div>
            <h2 className="text-3xl font-black">₨ {cash.toLocaleString()}</h2>
            <div className="flex items-center gap-2 text-xs mt-2">
              <TrendingUp size={14} /> +2.5% this week
            </div>
          </div>

          {/* Bank */}
          <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-xl hover:scale-105 transition">
            <div className="flex justify-between items-center mb-4">
              <p className="text-xs uppercase opacity-60">Bank Balance</p>
              <Landmark />
            </div>
            <h2 className="text-3xl font-black">₨ {bank.toLocaleString()}</h2>
            <div className="flex items-center gap-2 text-xs mt-2">
              <TrendingDown size={14} /> -1.2% this week
            </div>
          </div>

          {/* Total */}
          <div className="bg-white p-6 rounded-3xl shadow-xl border hover:scale-105 transition">
            <p className="text-xs text-slate-400 uppercase">Total Balance</p>
            <h2 className="text-3xl font-black text-slate-800 mt-2">₨ {total.toLocaleString()}</h2>
            <p className="text-xs text-slate-500 mt-2">Overall financial position</p>
          </div>

        </div>

        {/* Optional Chart Placeholder */}
        <div className="bg-white rounded-3xl p-6 shadow-xl border">
          <p className="text-sm font-bold text-slate-700 mb-4">Balance Trend (Coming Soon)</p>
          <div className="h-40 flex items-center justify-center text-slate-400 text-sm">
            Chart Area
          </div>
        </div>

      </div>
    </div>
  );
}
