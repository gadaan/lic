import React from 'react';
import { Plus, Search, Filter, Edit, Trash2 } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/Table';
import { Badge } from '../components/ui/Badge';
import { useLanguage } from '../contexts/LanguageContext';

const clientsData = [
  { id: '1', name: 'Acme Corp', company: 'Acme Corporation', email: 'contact@acme.com', phone: '+1 (555) 123-4567', status: 'active' },
  { id: '2', name: 'Globex', company: 'Globex Inc', email: 'info@globex.com', phone: '+1 (555) 987-6543', status: 'active' },
  { id: '3', name: 'Soylent', company: 'Soylent Corp', email: 'hello@soylent.com', phone: '+1 (555) 456-7890', status: 'inactive' },
  { id: '4', name: 'Initech', company: 'Initech LLC', email: 'admin@initech.com', phone: '+1 (555) 234-5678', status: 'active' },
  { id: '5', name: 'Umbrella', company: 'Umbrella Corp', email: 'contact@umbrella.com', phone: '+1 (555) 345-6789', status: 'active' },
  { id: '6', name: 'Massive Dynamic', company: 'Massive Dynamic', email: 'info@massive.com', phone: '+1 (555) 876-5432', status: 'active' },
];

type ClientsProps = {
  onNavigate: (page: string) => void;
  globalSearch?: string;
};

export function Clients({ onNavigate, globalSearch = '' }: ClientsProps) {
  const { t } = useLanguage();
  const [localSearch, setLocalSearch] = React.useState('');
  const search = localSearch || globalSearch;

  const filteredClients = clientsData.filter(client => 
    client.name.toLowerCase().includes(search.toLowerCase()) ||
    client.company.toLowerCase().includes(search.toLowerCase()) ||
    client.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">{t('clientsTitle')}</h1>
          <p className="text-sm text-gray-500 mt-1">{t('clientsDesc')}</p>
        </div>
        <Button onClick={() => onNavigate('client-form')}>
          <Plus className="w-4 h-4 mr-2" />
          {t('addClient')}
        </Button>
      </div>

      <Card>
        <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row gap-4 justify-between items-center">
          <div className="w-full sm:max-w-md">
            <Input
              placeholder={t('searchClients')}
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
              <TableHead>{t('clientName')}</TableHead>
              <TableHead>{t('company')}</TableHead>
              <TableHead>{t('email')}</TableHead>
              <TableHead>{t('phone')}</TableHead>
              <TableHead>{t('status')}</TableHead>
              <TableHead className="text-right">{t('actions')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredClients.length > 0 ? filteredClients.map((client) => (
              <TableRow key={client.id} onClick={() => onNavigate(`client-detail`)}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-medium text-xs">
                      {client.name.substring(0, 2).toUpperCase()}
                    </div>
                    <span className="font-medium text-gray-900">{client.name}</span>
                  </div>
                </TableCell>
                <TableCell>{client.company}</TableCell>
                <TableCell className="text-gray-500">{client.email}</TableCell>
                <TableCell className="text-gray-500">{client.phone}</TableCell>
                <TableCell>
                  {client.status === 'active' ? (
                    <Badge variant="success">{t('active')}</Badge>
                  ) : (
                    <Badge variant="default">{t('inactive')}</Badge>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button 
                      className="p-1.5 text-gray-400 hover:text-blue-600 rounded-md hover:bg-blue-50 transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate('client-form');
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
                <TableCell colSpan={6} className="text-center py-8 text-gray-500">{t('noClientsFound')}</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        
        <div className="p-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
          <div>{t('showing')} {filteredClients.length} {t('entries')}</div>
          <div className="flex gap-1">
            <Button variant="outline" size="sm" disabled>{t('previous')}</Button>
            <Button variant="outline" size="sm" disabled>{t('next')}</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
