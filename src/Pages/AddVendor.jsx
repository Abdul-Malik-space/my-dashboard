import React from 'react';

const AddVendor = () => {
  return (
    <div className="max-w-4xl mx-auto mt-10 p-8 bg-slate-50 rounded-xl shadow-lg border border-slate-200">
      {/* Header Section */}
      <div className="mb-8 border-b border-slate-200 pb-4">
        <h2 className="text-2xl font-bold text-slate-800">Add New Vendor</h2>
        <p className="text-slate-500">Enter the details below to add a new supplier/vendor to your system.</p>
      </div>

      <form className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Vendor Name */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-slate-700 mb-1">Vendor Name</label>
            <input 
              type="text" 
              placeholder="Enter vendor or company name"
              className="px-4 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 text-slate-800"
            />
          </div>

          {/* Vendor Phone Number */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-slate-700 mb-1">Vendor Phone Number</label>
            <input 
              type="tel" 
              placeholder="+92 300 0000000"
              className="px-4 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 text-slate-800"
            />
          </div>

          {/* Vendor Address */}
          <div className="flex flex-col md:col-span-2">
            <label className="text-sm font-semibold text-slate-700 mb-1">Vendor Address</label>
            <textarea 
              rows="3"
              placeholder="Enter full physical address of the vendor"
              className="px-4 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 text-slate-800"
            ></textarea>
          </div>

          {/* Opening Balance */}
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-slate-700 mb-1">Opening Balance</label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-slate-400 font-medium">Rs.</span>
              <input 
                type="number" 
                placeholder="0.00"
                className="w-full pl-10 pr-4 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200 text-slate-800"
              />
            </div>
          </div>

        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end space-x-4 pt-6 border-t border-slate-100">
          <button 
            type="button" 
            className="px-6 py-2 text-slate-600 font-medium hover:bg-slate-200 rounded-lg transition duration-200"
          >
            Cancel
          </button>
          <button 
            type="submit" 
            className="px-6 py-2 bg-indigo-700 text-white font-semibold rounded-lg hover:bg-indigo-800 shadow-md transform hover:-translate-y-0.5 transition duration-200"
          >
            Save Vendor
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddVendor;