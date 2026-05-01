import React from 'react';
// اگر آپ کے پاس lucide-react ہے تو یہ امپورٹ کریں، ورنہ اسے ہٹا دیں
import { Plus, PackagePlus, Hash } from 'lucide-react'; 

const AddItemsList = () => {
  return (
    <div className="max-w-5xl mx-auto mt-8 p-8 bg-slate-50 rounded-2xl shadow-xl border border-slate-200">
      
      {/* Header with Icon */}
      <div className="mb-8 border-b border-slate-200 pb-5 flex items-center gap-3">
        <div className="p-2 bg-blue-100 rounded-lg">
          <PackagePlus className="text-blue-600" size={30} /> 
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Add New Item</h2>
          <p className="text-slate-500 text-sm">Create a new product entry in the system</p>
        </div>
      </div>

      <form className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Item Name */}
          <div className="flex flex-col md:col-span-2">
            <label className="text-xs font-bold uppercase text-slate-600 mb-1.5 ml-1">Items Name</label>
            <input 
              type="text" 
              placeholder="Enter product name..."
              className="px-4 py-3 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
            />
          </div>

          {/* Item Code with Icon inside Input */}
          <div className="flex flex-col">
            <label className="text-xs font-bold uppercase text-slate-600 mb-1.5 ml-1">Items Code</label>
            <div className="relative">
              <span className="absolute left-3 top-3.5 text-slate-400">
                <Hash size={18} /> {/* Code Icon */}
              </span>
              <input 
                type="text" 
                placeholder="SKU-001"
                className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Categories */}
          <div className="flex flex-col">
            <label className="text-xs font-bold uppercase text-slate-600 mb-1.5 ml-1">Categories</label>
            <select className="px-4 py-3 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>General</option>
              <option>Electronics</option>
            </select>
          </div>

          {/* Brand */}
          <div className="flex flex-col">
            <label className="text-xs font-bold uppercase text-slate-600 mb-1.5 ml-1">Brand</label>
            <input 
              type="text" 
              placeholder="Brand name"
              className="px-4 py-3 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Units */}
          <div className="flex flex-col">
            <label className="text-xs font-bold uppercase text-slate-600 mb-1.5 ml-1">Units</label>
            <select className="px-4 py-3 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Pcs</option>
              <option>Kg</option>
              <option>Mtr</option>
            </select>
          </div>

          {/* Status */}
          <div className="flex flex-col">
            <label className="text-xs font-bold uppercase text-slate-600 mb-1.5 ml-1">Status</label>
            <select className="px-4 py-3 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>
        </div>

        {/* Action Buttons with Add Icon */}
        <div className="flex items-center justify-end space-x-4 pt-8 border-t border-slate-200">
          <button type="button" className="text-slate-500 font-bold px-6">Discard</button>
          
          <button 
            type="submit" 
            className="flex items-center gap-2 px-8 py-3 bg-blue-700 text-white font-bold rounded-xl hover:bg-blue-800 shadow-lg transition duration-200"
          >
            <Plus size={20} strokeWidth={3} /> {/* Adding Button Icon */}
            ADD ITEM
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddItemsList;