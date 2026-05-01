import React from 'react';

const NewPurchase = () => {
  return (
    <div className="space-y-6 pb-10">
      {/* Header Area */}
      <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-slate-100">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">New Purchase</h1>
          <p className="text-sm text-slate-500">Add or Update stock purchase</p>
        </div>
        <div className="text-xs font-medium text-slate-400">
          Home {'>'} Purchase List {'>'} New Purchase
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Purchase Details & Items Table */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Main Info Card */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Supplier Name *</label>
                <div className="flex gap-2">
                  <select className="flex-1 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500/20">
                    <option>ABC Suppliers</option>
                  </select>
                  <button className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Purchase Date *</label>
                <input type="date" defaultValue="2026-05-01" className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500/20" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Status *</label>
                <select className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500/20">
                  <option>Pending</option>
                  <option>Received</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Reference No</label>
                <input type="text" placeholder="REF-00123" className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500/20" />
              </div>
            </div>

            {/* Item Search Bar */}
            <div className="mt-8 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 3.75 9.375v-4.5ZM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 0 1-1.125-1.125v-4.5ZM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 13.5 9.375v-4.5Z" />
                </svg>
              </div>
              <input 
                type="text" 
                placeholder="Item name / Barcode / Itemcode" 
                className="w-full pl-10 pr-4 py-3 bg-white border-2 border-blue-100 rounded-xl outline-none focus:border-blue-500 transition-all shadow-inner"
              />
            </div>
          </div>

          {/* Items Table */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-800 text-white text-[11px] uppercase tracking-wider">
                  <th className="p-3">Item Name</th>
                  <th className="p-3 text-center">Quantity</th>
                  <th className="p-3">Purchase Price</th>
                  <th className="p-3">Discount</th>
                  <th className="p-3">Tax %</th>
                  <th className="p-3">Total</th>
                  <th className="p-3 text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-100">
                  <td colSpan="7" className="p-10 text-center text-slate-400 italic">
                    No items added yet. Search and add items above.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Side: Billing & Payments */}
        <div className="space-y-6">
          {/* Summary Card */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
            <h3 className="text-lg font-bold text-slate-800 border-b pb-2">Final Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-bold">$0.00</span>
              </div>
              <div className="flex justify-between items-center text-slate-600">
                <span>Other Charges</span>
                <input type="number" defaultValue="0.00" className="w-20 border rounded px-1 text-right text-sm py-1" />
              </div>
              <div className="flex justify-between items-center text-slate-600">
                <span>Discount on All</span>
                <input type="number" defaultValue="0.00" className="w-20 border rounded px-1 text-right text-sm py-1" />
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Round Off</span>
                <span className="font-bold">$0.00</span>
              </div>
              <div className="flex justify-between text-blue-700 bg-blue-50 p-3 rounded-lg mt-4 border border-blue-100">
                <span className="font-bold">Grand Total</span>
                <span className="text-xl font-black">$0.00</span>
              </div>
            </div>
            <textarea placeholder="Write a note here..." className="w-full mt-4 bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm outline-none h-20"></textarea>
          </div>

          {/* Payment Card */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
            <h3 className="text-lg font-bold text-slate-800 border-b pb-2">Make Payment</h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-500 block mb-1 uppercase">Amount</label>
                <input type="number" placeholder="0.00" className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2" />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 block mb-1 uppercase">Payment Type</label>
                <select className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2">
                  <option>-Select-</option>
                  <option>Cash</option>
                  <option>Bank Transfer</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 block mb-1 uppercase">Payment Note</label>
                <input type="text" className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2" />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button className="flex-1 bg-pink-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-pink-200 hover:bg-pink-700 transition-all active:scale-95 uppercase tracking-wider text-sm">Save Purchase</button>
            <button className="bg-slate-200 text-slate-600 font-bold px-6 py-3 rounded-xl hover:bg-slate-300 transition-all text-sm uppercase">Close</button>
          </div>
        </div>

      </div>

      <div className="text-center text-xs text-slate-400 mt-10 pb-4">
        Copyright © 2026 All rights reserved. | Urwa Packages -v1.0
      </div>
    </div>
  );
};

export default NewPurchase;