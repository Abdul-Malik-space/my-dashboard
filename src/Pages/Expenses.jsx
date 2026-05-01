import React, { useState } from "react";

function ExpensePro() {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Utility");
  const [success, setSuccess] = useState(false);

  const categories = ["Utility", "Maintenance", "Supplies"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-slate-100 p-6 md:p-12 font-sans">
      <div className="max-w-3xl mx-auto space-y-6">

        {/* Header */}
        <div className="bg-gradient-to-r from-rose-500 to-pink-500 text-white p-6 rounded-3xl shadow-xl">
          <h1 className="text-2xl font-bold tracking-wide">Expense Entry</h1>
          <p className="text-xs opacity-80">Track and manage your daily expenses</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-xl p-8 space-y-8">

          {/* Title */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-rose-500 uppercase">Expense Title</label>
            <input
              type="text"
              placeholder="Electricity Bill"
              className="w-full bg-slate-50 border rounded-xl p-4 font-semibold focus:border-rose-500 outline-none"
            />
          </div>

          {/* Amount */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-rose-500 uppercase">Amount</label>
            <div className="flex items-center bg-rose-50 border rounded-xl px-4 focus-within:border-rose-500">
              <span className="text-rose-500 font-bold text-lg mr-2">Rs</span>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full bg-transparent p-4 text-2xl font-bold outline-none"
              />
            </div>
          </div>

          {/* Category */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-rose-500 uppercase">Category</label>
            <div className="flex gap-3 flex-wrap">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
                    category === cat
                      ? "bg-rose-500 text-white shadow"
                      : "bg-slate-100 text-slate-600 hover:bg-rose-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Date */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-rose-500 uppercase">Date</label>
            <input
              type="date"
              className="w-full bg-slate-50 border rounded-xl p-4 outline-none focus:border-rose-500"
            />
          </div>

          {/* Note */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-rose-500 uppercase">Note</label>
            <textarea
              placeholder="Optional details..."
              className="w-full bg-slate-50 border rounded-xl p-4 outline-none focus:border-rose-500"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-4">
            <button className="px-6 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 font-semibold">Cancel</button>
            <button
              onClick={() => setSuccess(true)}
              className="px-8 py-3 rounded-xl text-white bg-gradient-to-r from-rose-500 to-pink-500 hover:scale-105 transition font-bold"
            >
              Save Expense
            </button>
          </div>
        </div>

        {/* Success */}
        {success && (
          <div className="bg-green-100 text-green-700 p-4 rounded-xl text-center font-semibold">
            Expense Added Successfully 🎉
          </div>
        )}
      </div>
    </div>
  );
}

export default ExpensePro;