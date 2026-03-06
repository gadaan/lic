import React from 'react';
import { Plus, Search, Filter, Download, Edit, Trash2 } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/Table';
import { Badge } from '../components/ui/Badge';
import { useLanguage } from '../contexts/LanguageContext';

const licensesData = [
  { id: '1', name: 'ERP Premium 2023', client: 'Acme Corp', product: 'ERP Premium', host: 'srv-01.acme.local', expires: '2024-11-15', modules: ['Finance', 'HR'], key: 'XXXX-XXXX-XXXX-1234', status: 'active' },
  { id: '2', name: 'HR Portal Base', client: 'Globex Inc', product: 'HR Portal', host: 'hr.globex.local', expires: '2023-10-01', modules: ['HR'], key: 'YYYY-YYYY-YYYY-5678', status: 'expired' },
  { id: '3', name: 'CRM Suite Cloud', client: 'Soylent Corp', product: 'CRM Suite', host: 'Cloud Hosted', expires: '2025-01-20', modules: ['Sales', 'Analytics'], key: 'ZZZZ-ZZZZ-ZZZZ-9012', status: 'active' },
  { id: '4', name: 'Finance Pro v2', client: 'Initech LLC', product: 'Finance Pro', host: 'fin.initech.net', expires: '2024-06-30', modules: ['Finance'], key: 'AAAA-AAAA-AAAA-3456', status: 'pending' },
  { id: '5', name: 'Stock & Logistics', client: 'Umbrella Corp', product: 'Stock & Logistics', host: 'wh.umbrella.com', expires: '2024-12-31', modules: ['Stock', 'Management'], key: 'BBBB-BBBB-BBBB-7890', status: 'active' },
];

type LicensesProps = {
  onNavigate: (page: string) => void;
  globalSearch?: string;
};

export function Licenses({ onNavigate, globalSearch = '' }: LicensesProps) {
  const { t } = useLanguage();
  const [localSearch, setLocalSearch] = React.useState('');
  const search = localSearch || globalSearch;

  const filteredLicenses = licensesData.filter(lic => 
    lic.name.toLowerCase().includes(search.toLowerCase()) ||
    lic.client.toLowerCase().includes(search.toLowerCase()) ||
    lic.product.toLowerCase().includes(search.toLowerCase()) ||
    lic.key.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">{t('licensesTitle')}</h1>
          <p className="text-sm text-gray-500 mt-1">{t('licensesDesc')}</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button onClick={() => onNavigate('license-form')}>
            <Plus className="w-4 h-4 mr-2" />
            {t('addLicense')}
          </Button>
        </div>
      </div>

      <Card>
        <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row gap-4 justify-between items-center">
          <div className="w-full sm:max-w-md">
            <Input
              placeholder={t('searchLicenses')}
              icon={<Search className="w-4 h-4" />}
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
            />
          </div>
          <Button variant="outline" className="w-full sm:w-auto">
            <Filter className="w-4 h-4 mr-2" />
            {t('filters')}
          </Button>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>License Name & Key</TableHead>
              <TableHead>{t('client')}</TableHead>
              <TableHead>{t('product')} / Modules</TableHead>
              <TableHead>Host / Machine</TableHead>
              <TableHead>{t('expirationDate')}</TableHead>
              <TableHead>{t('status')}</TableHead>
              <TableHead className="text-right">{t('actions')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredLicenses.length > 0 ? filteredLicenses.map((license) => (
              <TableRow key={license.id}>
                <TableCell>
                  <div className="font-medium text-gray-900">{license.name}</div>
                  <div className="text-xs text-gray-500 font-mono mt-1">{license.key}</div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-medium text-[10px]">
                      {license.client.substring(0, 2).toUpperCase()}
                    </div>
                    <span className="text-gray-900 font-medium">{license.client}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="text-gray-900">{license.product}</div>
                  <div className="flex gap-1 mt-1">
                    {license.modules.map(mod => (
                      <span key={mod} className="text-[10px] px-1.5 py-0.5 bg-gray-100 text-gray-600 rounded">
                        {mod}
                      </span>
                    ))}
                  </div>
                </TableCell>
                <TableCell className="text-gray-500">{license.host}</TableCell>
                <TableCell className="text-gray-500">{license.expires}</TableCell>
                <TableCell>
                  {license.status === 'active' ? (
                    <Badge variant="success">{t('active')}</Badge>
                  ) : license.status === 'expired' ? (
                    <Badge variant="danger">{t('expired')}</Badge>
                  ) : (
                    <Badge variant="warning">{t('pending')}</Badge>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button 
                      className="p-1.5 text-gray-400 hover:text-blue-600 rounded-md hover:bg-blue-50 transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate('license-form');
                      }}
                      title={t('edit')}
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button 
                      className="p-1.5 text-gray-400 hover:text-red-600 rounded-md hover:bg-red-50 transition-colors"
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
                </TableCell>
              </TableRow>
            )) : (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-gray-500">{t('noLicensesFound')}</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        
        <div className="p-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
          <div>{t('showing')} {filteredLicenses.length} {t('entries')}</div>
          <div className="flex gap-1">
            <Button variant="outline" size="sm" disabled>{t('previous')}</Button>
            <Button variant="outline" size="sm" disabled>{t('next')}</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
