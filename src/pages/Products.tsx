import React, { useState } from 'react';
import { Plus, Package, Users, Settings, Search, Edit, Trash2 } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useLanguage } from '../contexts/LanguageContext';

const productsData = [
  { id: '1', name: 'ERP Premium', description: 'Complete enterprise resource planning solution for large organizations.', activeLicenses: 124, icon: Package, color: 'bg-blue-500' },
  { id: '2', name: 'Stock & Logistics', description: 'Advanced inventory and supply chain management system.', activeLicenses: 86, icon: Package, color: 'bg-indigo-500' },
  { id: '3', name: 'HR Portal', description: 'Employee management, payroll, and recruitment portal.', activeLicenses: 215, icon: Users, color: 'bg-pink-500' },
  { id: '4', name: 'CRM Suite', description: 'Customer relationship management and sales tracking.', activeLicenses: 342, icon: Users, color: 'bg-orange-500' },
  { id: '5', name: 'Finance Pro', description: 'Accounting, invoicing, and financial reporting tools.', activeLicenses: 156, icon: Settings, color: 'bg-emerald-500' },
  { id: '6', name: 'BI Connector', description: 'Business intelligence and data visualization connector.', activeLicenses: 45, icon: Settings, color: 'bg-purple-500' },
];

type ProductsProps = {
  onNavigate: (page: string) => void;
  globalSearch?: string;
};

export function Products({ onNavigate, globalSearch = '' }: ProductsProps) {
  const { t } = useLanguage();
  const [localSearch, setLocalSearch] = useState('');
  const search = localSearch || globalSearch;

  const filteredProducts = productsData.filter(prod => 
    prod.name.toLowerCase().includes(search.toLowerCase()) ||
    prod.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">{t('productsTitle')}</h1>
          <p className="text-sm text-gray-500 mt-1">{t('productsDesc')}</p>
        </div>
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <Input
            placeholder={t('searchProducts')}
            icon={<Search className="w-4 h-4" />}
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="w-full sm:w-64"
          />
          <Button onClick={() => onNavigate('product-form')} className="whitespace-nowrap">
            <Plus className="w-4 h-4 mr-2" />
            {t('addProduct')}
          </Button>
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
          const Icon = product.icon;
          return (
            <Card key={product.id} className="hover:shadow-md transition-shadow cursor-pointer group">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-sm ${product.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="bg-gray-50 px-3 py-1 rounded-full text-xs font-medium text-gray-600 border border-gray-100">
                    {product.activeLicenses} {t('activeLicenses').toLowerCase()}
                  </div>
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mt-4 group-hover:text-[#E53935] transition-colors">{product.name}</h3>
                <p className="text-sm text-gray-500 mt-2 line-clamp-2 leading-relaxed">
                  {product.description}
                </p>
                
                <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-[10px] font-medium text-gray-600">
                        C{i}
                      </div>
                    ))}
                    <div className="w-8 h-8 rounded-full bg-gray-50 border-2 border-white flex items-center justify-center text-[10px] font-medium text-gray-500">
                      +12
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button 
                      className="p-2 text-gray-400 hover:text-blue-600 rounded-md hover:bg-blue-50 transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate('product-form');
                      }}
                      title={t('edit')}
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button 
                      className="p-2 text-gray-400 hover:text-red-600 rounded-md hover:bg-red-50 transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (window.confirm(t('confirmDelete'))) {
                          // Handle delete
                        }
                      }}
                      title={t('delete')}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
        </div>
      ) : (
        <div className="text-center py-12 text-gray-500 bg-white rounded-xl border border-gray-100">
          {t('noProductsFound')}
        </div>
      )}
    </div>
  );
}
