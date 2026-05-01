import React, { useState } from "react";
import { User, Shield, Settings, Upload } from "lucide-react";

export default function SettingsPro() {
  const [activeTab, setActiveTab] = useState("profile");
  const [logo, setLogo] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-gray-200 p-6 md:p-10">
      <div className="max-w-4xl mx-auto space-y-6">

        {/* Header */}
        <div className="bg-white rounded-3xl p-6 shadow-xl border">
          <h1 className="text-2xl font-bold text-slate-800">Settings</h1>
          <p className="text-xs text-slate-400">Manage your account & company preferences</p>

          {/* Tabs */}
          <div className="flex gap-3 mt-6">
            <button
              onClick={() => setActiveTab("profile")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === "profile" ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600"}`}
            >
              <User size={14} /> Profile
            </button>

            <button
              onClick={() => setActiveTab("security")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === "security" ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600"}`}
            >
              <Shield size={14} /> Security
            </button>

            <button
              onClick={() => setActiveTab("preferences")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === "preferences" ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600"}`}
            >
              <Settings size={14} /> Preferences
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-3xl p-8 shadow-xl border space-y-6">

          {/* PROFILE */}
          {activeTab === "profile" && (
            <div className="space-y-6">

              {/* Logo Upload */}
              <div className="flex items-center gap-6">
                <label className="cursor-pointer">
                  <input
                    type="file"
                    hidden
                    onChange={(e) => setLogo(e.target.files[0])}
                  />
                  <div className="w-24 h-24 rounded-2xl border-2 border-dashed flex items-center justify-center bg-slate-50">
                    {logo ? (
                      <span className="text-xs font-bold text-green-600">Uploaded</span>
                    ) : (
                      <Upload className="text-slate-400" />
                    )}
                  </div>
                </label>

                <div>
                  <h2 className="font-bold text-slate-800">Company Logo</h2>
                  <p className="text-xs text-slate-400">Upload your brand logo</p>
                </div>
              </div>

              <input className="w-full p-4 border rounded-xl" placeholder="Company Name" />
              <input className="w-full p-4 border rounded-xl" placeholder="Email Address" />
              <input className="w-full p-4 border rounded-xl" placeholder="Phone Number" />
            </div>
          )}

          {/* SECURITY */}
          {activeTab === "security" && (
            <div className="space-y-4">
              <input className="w-full p-4 border rounded-xl" placeholder="Current Password" />
              <input className="w-full p-4 border rounded-xl" placeholder="New Password" />
              <input className="w-full p-4 border rounded-xl" placeholder="Confirm Password" />
            </div>
          )}

          {/* PREFERENCES */}
          {activeTab === "preferences" && (
            <div className="space-y-4">
              <select className="w-full p-4 border rounded-xl">
                <option>Light Mode</option>
                <option>Dark Mode</option>
              </select>

              <select className="w-full p-4 border rounded-xl">
                <option>English</option>
                <option>Urdu</option>
              </select>
            </div>
          )}

          {/* Save Button */}
          <div className="flex justify-end">
            <button className="px-8 py-3 bg-slate-900 text-white rounded-xl text-xs font-bold hover:scale-105 transition">
              Save Changes
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
