import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './pages/Dashboard';
import { Clients } from './pages/Clients';
import { ClientDetail } from './pages/ClientDetail';
import { ClientForm } from './pages/ClientForm';
import { Licenses } from './pages/Licenses';
import { LicenseForm } from './pages/LicenseForm';
import { Products } from './pages/Products';
import { ProductForm } from './pages/ProductForm';
import { Employees } from './pages/Employees';
import { EmployeeForm } from './pages/EmployeeForm';
import { Settings } from './pages/Settings';

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [globalSearch, setGlobalSearch] = useState('');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard globalSearch={globalSearch} onNavigate={setCurrentPage} />;
      case 'clients':
        return <Clients onNavigate={setCurrentPage} globalSearch={globalSearch} />;
      case 'client-detail':
        return <ClientDetail onNavigate={setCurrentPage} />;
      case 'client-form':
        return <ClientForm onNavigate={setCurrentPage} />;
      case 'licenses':
        return <Licenses onNavigate={setCurrentPage} globalSearch={globalSearch} />;
      case 'license-form':
        return <LicenseForm onNavigate={setCurrentPage} />;
      case 'products':
        return <Products onNavigate={setCurrentPage} globalSearch={globalSearch} />;
      case 'product-form':
        return <ProductForm onNavigate={setCurrentPage} />;
      case 'employees':
        return <Employees onNavigate={setCurrentPage} globalSearch={globalSearch} />;
      case 'employee-form':
        return <EmployeeForm onNavigate={setCurrentPage} />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard globalSearch={globalSearch} onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] font-sans text-gray-900 flex">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        <Header searchTerm={globalSearch} onSearchChange={setGlobalSearch} />
        <main className="flex-1 p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {renderPage()}
          </div>
        </main>
      </div>
    </div>
  );
}
