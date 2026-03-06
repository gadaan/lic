import React from 'react';
import { Plus, Search, Filter, Edit, Trash2 } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/Table';
import { Badge } from '../components/ui/Badge';
import { useLanguage } from '../contexts/LanguageContext';

const employeesData = [
  { id: '1', name: 'Alice Smith', role: 'Administrator', email: 'alice@licensepro.com', department: 'IT', status: 'active' },
  { id: '2', name: 'Bob Johnson', role: 'Support Agent', email: 'bob@licensepro.com', department: 'Support', status: 'active' },
  { id: '3', name: 'Charlie Brown', role: 'Sales Manager', email: 'charlie@licensepro.com', department: 'Sales', status: 'inactive' },
  { id: '4', name: 'Diana Prince', role: 'Account Executive', email: 'diana@licensepro.com', department: 'Sales', status: 'active' },
  { id: '5', name: 'Evan Wright', role: 'Support Agent', email: 'evan@licensepro.com', department: 'Support', status: 'active' },
];

type EmployeesProps = {
  onNavigate: (page: string) => void;
  globalSearch?: string;
};

export function Employees({ onNavigate, globalSearch = '' }: EmployeesProps) {
  const { t } = useLanguage();
  const [localSearch, setLocalSearch] = React.useState('');
  const search = localSearch || globalSearch;

  const filteredEmployees = employeesData.filter(emp => 
    emp.name.toLowerCase().includes(search.toLowerCase()) ||
    emp.role.toLowerCase().includes(search.toLowerCase()) ||
    emp.email.toLowerCase().includes(search.toLowerCase()) ||
    emp.department.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">{t('employeesTitle')}</h1>
          <p className="text-sm text-gray-500 mt-1">{t('employeesDesc')}</p>
        </div>
        <Button onClick={() => onNavigate('employee-form')}>
          <Plus className="w-4 h-4 mr-2" />
          {t('addEmployee')}
        </Button>
      </div>

      <Card>
        <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row gap-4 justify-between items-center">
          <div className="w-full sm:max-w-md">
            <Input
              placeholder={t('searchEmployees')}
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
              <TableHead>{t('employeeName')}</TableHead>
              <TableHead>{t('role')}</TableHead>
              <TableHead>{t('email')}</TableHead>
              <TableHead>{t('department')}</TableHead>
              <TableHead>{t('status')}</TableHead>
              <TableHead className="text-right">{t('actions')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredEmployees.length > 0 ? filteredEmployees.map((employee) => (
              <TableRow key={employee.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-medium text-xs">
                      {employee.name.substring(0, 2).toUpperCase()}
                    </div>
                    <span className="font-medium text-gray-900">{employee.name}</span>
                  </div>
                </TableCell>
                <TableCell>{employee.role}</TableCell>
                <TableCell className="text-gray-500">{employee.email}</TableCell>
                <TableCell className="text-gray-500">{employee.department}</TableCell>
                <TableCell>
                  {employee.status === 'active' ? (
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
                        onNavigate('employee-form');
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
                <TableCell colSpan={6} className="text-center py-8 text-gray-500">{t('noEmployeesFound')}</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        
        <div className="p-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
          <div>{t('showing')} {filteredEmployees.length} {t('entries')}</div>
          <div className="flex gap-1">
            <Button variant="outline" size="sm" disabled>{t('previous')}</Button>
            <Button variant="outline" size="sm" disabled>{t('next')}</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
