import React, { useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

type ProductFormProps = {
  onNavigate: (page: string) => void;
};

const availableModules = [
  { id: 'mgt', name: 'Management', desc: 'Core management features' },
  { id: 'fin', name: 'Finance', desc: 'Accounting and billing' },
  { id: 'stk', name: 'Stock', desc: 'Inventory control' },
  { id: 'hr', name: 'HR', desc: 'Human resources' },
  { id: 'ana', name: 'Analytics', desc: 'Advanced reporting' },
  { id: 'sal', name: 'Sales', desc: 'CRM and pipeline' },
];

export function ProductForm({ onNavigate }: ProductFormProps) {
  const [selectedModules, setSelectedModules] = useState<string[]>(['mgt']);

  const toggleModule = (id: string) => {
    if (selectedModules.includes(id)) {
      setSelectedModules(selectedModules.filter(m => m !== id));
    } else {
      setSelectedModules([...selectedModules, id]);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => onNavigate('products')}
          className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Add Product</h1>
          <p className="text-sm text-gray-500 mt-1">Create a new software product and define its modules.</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Product Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
              <Input placeholder="e.g. ERP Premium" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea 
                className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm placeholder-gray-400 focus:border-[#E53935] focus:outline-none focus:ring-1 focus:ring-[#E53935]"
                rows={4}
                placeholder="Brief description of the product..."
              ></textarea>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-100">
            <label className="block text-sm font-medium text-gray-700 mb-4">Included Modules</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {availableModules.map((mod) => {
                const isSelected = selectedModules.includes(mod.id);
                return (
                  <div 
                    key={mod.id}
                    onClick={() => toggleModule(mod.id)}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      isSelected 
                        ? 'border-[#E53935] bg-red-50' 
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className={`font-medium ${isSelected ? 'text-[#E53935]' : 'text-gray-900'}`}>
                          {mod.name}
                        </h4>
                        <p className={`text-xs mt-1 ${isSelected ? 'text-red-700/70' : 'text-gray-500'}`}>
                          {mod.desc}
                        </p>
                      </div>
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                        isSelected ? 'bg-[#E53935] border-[#E53935]' : 'border-gray-300'
                      }`}>
                        {isSelected && <Check className="w-3 h-3 text-white" />}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => onNavigate('products')}>Cancel</Button>
        <Button onClick={() => onNavigate('products')}>Save Product</Button>
      </div>
    </div>
  );
}
