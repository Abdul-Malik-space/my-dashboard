import React, { useState } from 'react';
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';
import Dashboard from './components/Dashboard/Dashboard';
import AddCustomer from "./pages/AddCustomer";
import AddVendor from './pages/AddVendor';
import AddTraders from './pages/AddTraders';
import AddItemsList from './pages/AddItemsList';
import AddCatagries from './pages/AddCatagries';
import BrandLIst from './pages/BrandLIst';
import NewPurchase from './pages/Purchase';
import LaminationForm from './pages/Lamination';
import PrintingEntry from './pages/PrintingForm';
import DieCuttingEntry from './pages/DieCutting';
import PastingEntry from './pages/Pasting';
import OtherWorkEntry from './pages/OtherWork';
import DepartmentForm from './pages/Department';
import ReadyProductEntry from './pages/ReadyProduct';
import SaleEntry from './pages/Sales';
import ExpensePro from './pages/Expenses';
import PayrollEntry from './pages/Payroll';
import AccountsOverview from './pages/Accounts';
import ReportsDashboard from './pages/Reports';
import SettingsPro from './pages/Setting';




function App() {
  const [sideBarCollapsed, setSideBarCollapsed] = useState(false);
  const [currentPage, setCurrentPage] = useState("dashboard");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className='flex h-screen overflow-hidden'>
        <Sidebar
          collapsed={sideBarCollapsed}
          onToggle={() => setSideBarCollapsed(!sideBarCollapsed)}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
        <div className='flex-1 flex flex-col overflow-hidden'> 
          <Header
            sidebarCollapsed={sideBarCollapsed}
            onToggleSidebar={() => setSideBarCollapsed(!sideBarCollapsed)}
          />
          <main className="flex-1 overflow-y-auto h-[calc(100vh-64px)]">
            <div className="p-6 space-y-6">
              {currentPage === "dashboard" && <Dashboard />}
              {currentPage === "add-customer" && <AddCustomer />}
              {currentPage === "add-vendor" && <AddVendor />}
              {currentPage === "add-trader" && <AddTraders />}
             {currentPage === "list-items" && <AddItemsList />}
             {currentPage === "categories-list" && <AddCatagries />}
             {currentPage === "brand-list" && <BrandLIst />}
             {currentPage === "purchase" && <NewPurchase />}
             {currentPage === "lamination" && <LaminationForm />}
             {currentPage === "printing" && <PrintingEntry />}
             {currentPage === "die-cutting" && < DieCuttingEntry/>}
             {currentPage === "pasting" && < PastingEntry/>}
             {currentPage === "other-work" && < OtherWorkEntry/>}
             {currentPage === "departments" && < DepartmentForm/>}
             {currentPage === "ready-product" && < ReadyProductEntry/>}
             {currentPage === "sale" && < SaleEntry/>}
             {currentPage === "expense" && < ExpensePro/>}
             {currentPage === "payroll" && < PayrollEntry/>}
             {currentPage === "accounts" && < AccountsOverview/>}
             {currentPage === "reports" && < ReportsDashboard/>}
             {currentPage === "settings" && < SettingsPro/>}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;