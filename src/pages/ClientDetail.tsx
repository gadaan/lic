import React, { useState } from 'react';
import { ArrowLeft, Mail, Phone, Building, Plus, FileText, Activity, Key } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/Table';
import { Badge } from '../components/ui/Badge';

type ClientDetailProps = {
  onNavigate: (page: string) => void;
};

const clientLicenses = [
  { id: '1', name: 'ERP Premium 2023', product: 'ERP Premium', host: 'srv-01.acme.local', expires: '2024-11-15', key: 'XXXX-XXXX-XXXX-1234', status: 'active' },
  { id: '2', name: 'HR Portal Base', product: 'HR Portal', host: 'hr.acme.local', expires: '2023-10-01', key: 'YYYY-YYYY-YYYY-5678', status: 'expired' },
  { id: '3', name: 'CRM Suite Cloud', product: 'CRM Suite', host: 'Cloud Hosted', expires: '2025-01-20', key: 'ZZZZ-ZZZZ-ZZZZ-9012', status: 'active' },
];

export function ClientDetail({ onNavigate }: ClientDetailProps) {
  const [activeTab, setActiveTab] = useState('licenses');

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => onNavigate('clients')}
          className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Acme Corp</h1>
          <p className="text-sm text-gray-500 mt-1">Client details and license management</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardContent className="p-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#E53935] to-orange-400 flex items-center justify-center text-white text-3xl font-bold shadow-md mb-4">
                AC
              </div>
              <h2 className="text-xl font-bold text-gray-900">Acme Corporation</h2>
              <Badge variant="success" className="mt-2">Active Client</Badge>
            </div>
            
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">contact@acme.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Building className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">123 Business Rd, Suite 100<br/>New York, NY 10001</span>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-gray-100">
              <Button className="w-full" onClick={() => onNavigate('license-form')}>
                <Plus className="w-4 h-4 mr-2" />
                Add License
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 flex flex-col">
          <div className="border-b border-gray-100 flex overflow-x-auto">
            <button
              className={`px-6 py-4 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
                activeTab === 'licenses' ? 'border-[#E53935] text-[#E53935]' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
              onClick={() => setActiveTab('licenses')}
            >
              <div className="flex items-center gap-2">
                <Key className="w-4 h-4" />
                Client Licenses
              </div>
            </button>
            <button
              className={`px-6 py-4 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
                activeTab === 'activity' ? 'border-[#E53935] text-[#E53935]' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
              onClick={() => setActiveTab('activity')}
            >
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4" />
                Activity History
              </div>
            </button>
            <button
              className={`px-6 py-4 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
                activeTab === 'notes' ? 'border-[#E53935] text-[#E53935]' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
              onClick={() => setActiveTab('notes')}
            >
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Notes
              </div>
            </button>
          </div>

          <div className="flex-1 p-0">
            {activeTab === 'licenses' && (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>License Name</TableHead>
                    <TableHead>Product</TableHead>
                    <TableHead>Host / Machine</TableHead>
                    <TableHead>Expiration</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {clientLicenses.map((license) => (
                    <TableRow key={license.id}>
                      <TableCell>
                        <div className="font-medium text-gray-900">{license.name}</div>
                        <div className="text-xs text-gray-500 font-mono mt-1">{license.key}</div>
                      </TableCell>
                      <TableCell className="text-gray-500">{license.product}</TableCell>
                      <TableCell className="text-gray-500">{license.host}</TableCell>
                      <TableCell className="text-gray-500">{license.expires}</TableCell>
                      <TableCell>
                        {license.status === 'active' ? (
                          <Badge variant="success">Active</Badge>
                        ) : (
                          <Badge variant="danger">Expired</Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
            
            {activeTab === 'activity' && (
              <div className="p-8 text-center text-gray-500">
                <Activity className="w-12 h-12 mx-auto text-gray-300 mb-4" />
                <p>No recent activity found for this client.</p>
              </div>
            )}
            
            {activeTab === 'notes' && (
              <div className="p-8 text-center text-gray-500">
                <FileText className="w-12 h-12 mx-auto text-gray-300 mb-4" />
                <p>No notes have been added yet.</p>
                <Button variant="outline" className="mt-4">Add Note</Button>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
