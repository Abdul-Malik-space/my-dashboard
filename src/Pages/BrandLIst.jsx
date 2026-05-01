import React from 'react';
import { PencilSquareIcon, TrashIcon, PlusIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';

const BrandList = () => {
  const brands = [
    { id: 1, code: "BR0001", name: "Dell", description: "Computer Brand", status: "Active" },
    { id: 2, code: "BR0002", name: "Samsung", description: "Electronics Brand", status: "Active" },
    { id: 3, code: "BR0003", name: "Apple", description: "Premium Tech", status: "Inactive" },
  ];

  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
      {/* Top Header Section */}
      <div className="p-5 border-b border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Brands List</h2>
          <p className="text-sm text-slate-500 mt-0.5">View and manage your product brands</p>
        </div>
        <button className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white px-5 py-2.5 rounded-lg shadow-sm transition-all font-semibold text-sm">
          <PlusIcon className="w-5 h-5" />
          Add Brand
        </button>
      </div>

      {/* Filter & Search Section */}
      <div className="p-4 bg-slate-50/50 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
          Show 
          <select className="border border-slate-300 rounded px-2 py-1 outline-none focus:ring-2 focus:ring-cyan-500/20">
            <option>10</option>
            <option>25</option>
            <option>50</option>
          </select>
          entries
        </div>
        
        <div className="relative w-full sm:w-64">
          <MagnifyingGlassIcon className="w-5 h-5 absolute left-3 top-2.5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search brand..." 
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-300 rounded-lg text-sm outline-none focus:border-cyan-500 transition-all shadow-sm"
          />
        </div>
      </div>

      {/* Table Section */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-800 text-white">
              <th className="p-4 text-xs font-bold uppercase tracking-wider w-16 text-center">#</th>
              <th className="p-4 text-xs font-bold uppercase tracking-wider border-l border-slate-700">Brand Code</th>
              <th className="p-4 text-xs font-bold uppercase tracking-wider border-l border-slate-700">Brand Name</th>
              <th className="p-4 text-xs font-bold uppercase tracking-wider border-l border-slate-700">Description</th>
              <th className="p-4 text-xs font-bold uppercase tracking-wider border-l border-slate-700 text-center">Status</th>
              <th className="p-4 text-xs font-bold uppercase tracking-wider border-l border-slate-700 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {brands.map((brand, index) => (
              <tr key={brand.id} className="hover:bg-cyan-50/30 transition-colors group">
                <td className="p-4 text-sm text-slate-600 text-center font-medium">{index + 1}</td>
                <td className="p-4 text-sm text-slate-700 font-semibold">{brand.code}</td>
                <td className="p-4 text-sm text-slate-700">{brand.name}</td>
                <td className="p-4 text-sm text-slate-500 italic">{brand.description}</td>
                <td className="p-4 text-center">
                  <span className={`px-3 py-1 text-[10px] font-black rounded-full uppercase tracking-tighter ${
                    brand.status === "Active" 
                    ? "bg-green-100 text-green-700 border border-green-200" 
                    : "bg-red-100 text-red-700 border border-red-200"
                  }`}>
                    {brand.status}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex justify-center gap-2">
                    <button className="p-2 text-cyan-600 hover:bg-cyan-100 rounded-lg transition-all" title="Edit">
                      <PencilSquareIcon className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-red-500 hover:bg-red-100 rounded-lg transition-all" title="Delete">
                      <TrashIcon className="w-5 h-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="p-4 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/30">
        <p className="text-sm text-slate-500 font-medium">
          Showing 1 to {brands.length} of {brands.length} entries
        </p>
        <div className="flex items-center gap-1">
          <button className="px-3 py-1.5 text-sm font-semibold text-slate-400 hover:text-slate-600 transition-colors">Previous</button>
          <button className="w-8 h-8 flex items-center justify-center rounded bg-cyan-600 text-white text-sm font-bold shadow-sm shadow-cyan-200">1</button>
          <button className="px-3 py-1.5 text-sm font-semibold text-slate-400 hover:text-slate-600 transition-colors">Next</button>
        </div>
      </div>
    </div>
  );
};

export default BrandList;