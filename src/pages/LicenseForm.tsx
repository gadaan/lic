import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

type LicenseFormProps = {
  onNavigate: (page: string) => void;
};

export function LicenseForm({ onNavigate }: LicenseFormProps) {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => onNavigate('licenses')}
          className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Add License</h1>
          <p className="text-sm text-gray-500 mt-1">Issue a new software license to a client.</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>License Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Client</label>
              <select className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-[#E53935] focus:outline-none focus:ring-1 focus:ring-[#E53935]">
                <option>Select a client...</option>
                <option>Acme Corp</option>
                <option>Globex Inc</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Product</label>
              <select className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-[#E53935] focus:outline-none focus:ring-1 focus:ring-[#E53935]">
                <option>Select a product...</option>
                <option>ERP Premium</option>
                <option>HR Portal</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">License Name</label>
              <Input placeholder="e.g. Acme ERP 2024" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Host / Machine ID</label>
              <Input placeholder="srv-01.local" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Expiration Date</label>
              <Input type="date" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">License Key</label>
              <div className="flex gap-2">
                <Input placeholder="XXXX-XXXX-XXXX-XXXX" className="font-mono flex-1" />
                <Button variant="outline" type="button">Generate</Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => onNavigate('licenses')}>Cancel</Button>
        <Button onClick={() => onNavigate('licenses')}>Save License</Button>
      </div>
    </div>
  );
}
