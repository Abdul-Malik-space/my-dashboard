import React from 'react';

const AddCustomer = () => {
  return (
    <div className="max-w-4xl mx-auto mt-10 p-8 bg-slate-50 rounded-xl shadow-lg border border-slate-200">
      <div className="mb-8 border-b border-slate-200 pb-4">
        <h2 className="text-2xl font-bold text-slate-800">Add New Customer</h2>
        <p className="text-slate-500">Please fill in the details below to register a new customer.</p>
      </div>

      <form className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Customer Name */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-slate-700 mb-1">Customer Name</label>
            <input 
              type="text" 
              placeholder="Enter full name"
              className="px-4 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 text-slate-800"
            />
          </div>

          {/* Customer Phone */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-slate-700 mb-1">Customer Phone</label>
            <input 
              type="tel" 
              placeholder="+92 300 1234567"
              className="px-4 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 text-slate-800"
            />
          </div>

          {/* Company Name */}
          <div className="flex flex-col md:col-span-2">
            <label className="text-sm font-semibold text-slate-700 mb-1">Company Name</label>
            <input 
              type="text" 
              placeholder="e.g. Tech Solutions Pvt Ltd"
              className="px-4 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 text-slate-800"
            />
          </div>

          {/* Customer Address */}
          <div className="flex flex-col md:col-span-2">
            <label className="text-sm font-semibold text-slate-700 mb-1">Customer Address</label>
            <textarea 
              rows="3"
              placeholder="Full physical address"
              className="px-4 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 text-slate-800"
            ></textarea>
          </div>

          {/* Opening Balance */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-slate-700 mb-1">Opening Balance</label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-slate-400">Rs.</span>
              <input 
                type="number" 
                placeholder="0.00"
                className="w-full pl-10 pr-4 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 text-slate-800"
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end space-x-4 pt-6">
          <button 
            type="button" 
            className="px-6 py-2 text-slate-600 font-medium hover:bg-slate-200 rounded-lg transition duration-200"
          >
            Cancel
          </button>
          <button 
            type="submit" 
            className="px-6 py-2 bg-slate-800 text-white font-semibold rounded-lg hover:bg-slate-900 shadow-md transform hover:-translate-y-0.5 transition duration-200"
          >
            Save Customer
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddCustomer;