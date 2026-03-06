import React from 'react';
import { Search, Bell, ChevronDown } from 'lucide-react';
import { Input } from './ui/Input';
import { useLanguage } from '../contexts/LanguageContext';

type HeaderProps = {
  searchTerm: string;
  onSearchChange: (value: string) => void;
};

export function Header({ searchTerm, onSearchChange }: HeaderProps) {
  const { t } = useLanguage();

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex-1 max-w-xl">
        <Input
          type="text"
          placeholder={t('searchPlaceholder')}
          icon={<Search className="w-4 h-4" />}
          className="bg-gray-50 border-transparent focus:bg-white"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      
      <div className="flex items-center gap-6">
        <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors rounded-full hover:bg-gray-50">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#E53935] rounded-full border-2 border-white"></span>
        </button>
        
        <div className="flex items-center gap-3 pl-6 border-l border-gray-200 cursor-pointer">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#E53935] to-orange-400 flex items-center justify-center text-white font-medium shadow-sm">
            JD
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-medium text-gray-900 leading-none">Jane Doe</p>
            <p className="text-xs text-gray-500 mt-1">Administrator</p>
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </div>
      </div>
    </header>
  );
}
