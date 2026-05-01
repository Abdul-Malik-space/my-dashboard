import React from 'react';
import { PencilSquareIcon, TrashIcon, PlusIcon } from '@heroicons/react/24/outline';

const AddCatagries = () => {
  // سیمپل ڈیٹا
  const categories = [
    { id: 1, name: "Sample Record 1", status: "Active", date: "2024-12-27" },
    { id: 2, name: "Sample Record 2", status: "Active", date: "2024-12-26" },
    { id: 3, name: "Sample Record 3", status: "Inactive", date: "2024-12-25" },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      {/* Header Section */}
      <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
        <h2 className="text-lg font-semibold text-slate-700">Categories List</h2>
        <button className="flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded shadow-sm transition-colors text-sm font-medium">
          <PlusIcon className="w-4 h-4" />
          Add New
        </button>
      </div>

      {/* Table Section */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white border-b border-gray-200">
              <th className="p-4 text-sm font-bold text-slate-600 w-16">#</th>
              <th className="p-4 text-sm font-bold text-slate-600">Name</th>
              <th className="p-4 text-sm font-bold text-slate-600">Status</th>
              <th className="p-4 text-sm font-bold text-slate-600">Date</th>
              <th className="p-4 text-sm font-bold text-slate-600 text-center w-32">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {categories.map((item, index) => (
              <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                <td className="p-4 text-sm text-slate-600">{index + 1}</td>
                <td className="p-4 text-sm text-slate-700 font-medium">{item.name}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 text-xs font-bold rounded ${
                    item.status === "Active" 
                    ? "bg-green-500 text-white" 
                    : "bg-orange-500 text-white"
                  }`}>
                    {item.status}
                  </span>
                </td>
                <td className="p-4 text-sm text-slate-600">{item.date}</td>
                <td className="p-4">
                  <div className="flex justify-center gap-2">
                    {/* Edit Button */}
                    <button className="p-1.5 bg-cyan-500 hover:bg-cyan-600 text-white rounded transition-colors shadow-sm">
                      <PencilSquareIcon className="w-4 h-4" />
                    </button>
                    {/* Delete Button */}
                    <button className="p-1.5 bg-red-500 hover:bg-red-600 text-white rounded transition-colors shadow-sm">
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AddCatagries;