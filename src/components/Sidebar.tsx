import React from 'react';
import { LayoutDashboard, Users, UserCircle, Key, Package, Settings } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

type SidebarProps = {
  currentPage: string;
  onNavigate: (page: string) => void;
};

export function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  const { t } = useLanguage();

  const navItems = [
    { id: 'dashboard', label: t('dashboard'), icon: LayoutDashboard },
    { id: 'clients', label: t('clients'), icon: Users },
    { id: 'employees', label: t('employees'), icon: UserCircle },
    { id: 'licenses', label: t('licenses'), icon: Key },
    { id: 'products', label: t('products'), icon: Package },
    { id: 'settings', label: t('settings'), icon: Settings },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-screen fixed left-0 top-0">
      <div className="h-16 flex items-center px-6 border-b border-gray-100">
        <div 
          className="flex items-center gap-3 text-[#E53935] font-bold text-3xl tracking-tight cursor-pointer" 
          style={{ fontFamily: 'Georgia, serif' }}
          onClick={() => onNavigate('dashboard')}
        >
          <svg width="48" height="48" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            {/* Top red diamond */}
            <path d="M50 5 L65 15 L50 25 L35 15 Z" fill="#E53935" />
            
            {/* Left red diamond */}
            <path d="M20 35 L35 45 L20 55 L5 45 Z" fill="#E53935" />
            
            {/* Right red diamond */}
            <path d="M80 35 L95 45 L80 55 L65 45 Z" fill="#E53935" />
            
            {/* Bottom red diamond */}
            <path d="M50 65 L65 75 L50 85 L35 75 Z" fill="#E53935" />
            
            {/* Top-left grey cube */}
            <path d="M35 15 L50 25 L50 45 L35 35 Z" fill="#9CA3AF" />
            <path d="M20 25 L35 35 L35 15 L20 5 Z" fill="#D1D5DB" />
            <path d="M20 25 L20 45 L35 35 L35 15 Z" fill="#6B7280" />
            
            {/* Top-right grey cube */}
            <path d="M65 15 L50 25 L50 45 L65 35 Z" fill="#D1D5DB" />
            <path d="M80 25 L65 35 L65 15 L80 5 Z" fill="#9CA3AF" />
            <path d="M80 25 L80 45 L65 35 L65 15 Z" fill="#6B7280" />
            
            {/* Bottom-left grey cube */}
            <path d="M35 45 L50 55 L50 75 L35 65 Z" fill="#9CA3AF" />
            <path d="M20 55 L35 65 L35 45 L20 35 Z" fill="#D1D5DB" />
            <path d="M20 55 L20 75 L35 65 L35 45 Z" fill="#6B7280" />
            
            {/* Bottom-right grey cube */}
            <path d="M65 45 L50 55 L50 75 L65 65 Z" fill="#D1D5DB" />
            <path d="M80 55 L65 65 L65 45 L80 35 Z" fill="#9CA3AF" />
            <path d="M80 55 L80 75 L65 65 L65 45 Z" fill="#6B7280" />
          </svg>
          AC2I
        </div>
      </div>
      
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id || (currentPage.startsWith('client-') && item.id === 'clients') || (currentPage.startsWith('product-') && item.id === 'products');
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-red-50 text-[#E53935]'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-[#E53935]' : 'text-gray-400'}`} />
              {item.label}
            </button>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-gray-100">
        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">{t('systemStatus')}</p>
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            {t('allSystemsOperational')}
          </div>
        </div>
      </div>
    </aside>
  );
}
