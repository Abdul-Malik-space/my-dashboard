import React, { useState } from "react";
import { FileText, FileSpreadsheet, Download } from "lucide-react";

export default function ReportsDashboardPro() {
  const [active, setActive] = useState(null);

  const reports = [
    {
      id: "pdf",
      title: "Production Report",
      type: "PDF",
      color: "blue",
      icon: <FileText />,
    },
    {
      id: "xls",
      title: "Financial Summary",
      type: "XLS",
      color: "emerald",
      icon: <FileSpreadsheet />,
    },
  ];

  return (
    <div className="space-y-6 p-6">

      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-slate-800">Reports Dashboard</h2>
        <span className="text-xs text-slate-400">Download & Manage Reports</span>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reports.map((report) => (
          <div
            key={report.id}
            onClick={() => setActive(report.id)}
            className={`cursor-pointer bg-white border-2 rounded-3xl p-6 transition-all shadow-sm hover:shadow-xl hover:scale-105 ${
              active === report.id
                ? `border-${report.color}-500`
                : "border-slate-100"
            }`}
          >
            <div className="flex justify-between items-center mb-4">
              <div
                className={`p-3 rounded-xl bg-${report.color}-100 text-${report.color}-600`}
              >
                {report.icon}
              </div>
              <span className="text-xs font-bold text-slate-400 uppercase">
                {report.type}
              </span>
            </div>

            <h3 className="text-lg font-bold text-slate-800 mb-1">
              {report.title}
            </h3>
            <p className="text-xs text-slate-400">Click to select & download</p>

            {/* Action */}
            <div className="mt-4 flex justify-end">
              <button
                className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                  active === report.id
                    ? `bg-${report.color}-500 text-white`
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                <Download size={14} /> Download
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Info */}
      {active && (
        <div className="bg-green-100 text-green-700 p-4 rounded-xl text-sm">
          Report ready for download 🎉
        </div>
      )}
    </div>
  );
}
