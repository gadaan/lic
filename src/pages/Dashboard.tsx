import React from 'react';
import { Users, UserCircle, Key, Package, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/Table';
import { Badge } from '../components/ui/Badge';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useLanguage } from '../contexts/LanguageContext';

const activityData = [
  { name: 'Jan', active: 400, expired: 24 },
  { name: 'Feb', active: 300, expired: 13 },
  { name: 'Mar', active: 200, expired: 98 },
  { name: 'Apr', active: 278, expired: 39 },
  { name: 'May', active: 189, expired: 48 },
  { name: 'Jun', active: 239, expired: 38 },
  { name: 'Jul', active: 349, expired: 43 },
];

const pieData = [
  { name: 'Active', value: 842 },
  { name: 'Expired', value: 124 },
  { name: 'Pending', value: 45 },
];

const COLORS = ['#10B981', '#EF4444', '#F59E0B'];

const expiringLicenses = [
  { id: '1', client: 'Acme Corp', product: 'ERP Premium', date: '2023-11-15', status: 'warning' },
  { id: '2', client: 'Globex Inc', product: 'HR Portal', date: '2023-11-18', status: 'warning' },
  { id: '3', client: 'Soylent Corp', product: 'CRM Suite', date: '2023-11-20', status: 'warning' },
  { id: '4', client: 'Initech', product: 'Finance Pro', date: '2023-11-25', status: 'warning' },
];

export function Dashboard({ globalSearch = '', onNavigate }: { globalSearch?: string, onNavigate?: (page: string) => void }) {
  const { t } = useLanguage();

  const stats = [
    { title: t('totalClients'), value: '1,248', change: '+12%', trend: 'up', icon: Users, target: 'clients' },
    { title: t('totalEmployees'), value: '45', change: '+2%', trend: 'up', icon: UserCircle, target: 'employees' },
    { title: t('totalLicenses'), value: '8,429', change: '+18%', trend: 'up', icon: Key, target: 'licenses' },
    { title: t('totalProducts'), value: '12', change: '0%', trend: 'neutral', icon: Package, target: 'products' },
    { title: t('activeLicenses'), value: '7,842', change: '+5%', trend: 'up', icon: Key, color: 'text-green-600', bg: 'bg-green-100', target: 'licenses' },
    { title: t('expiredLicenses'), value: '124', change: '-2%', trend: 'down', icon: Key, color: 'text-red-600', bg: 'bg-red-100', target: 'licenses' },
  ];

  const pieData = [
    { name: t('active'), value: 842 },
    { name: t('expired'), value: 124 },
    { name: t('pending'), value: 45 },
  ];

  const filteredLicenses = expiringLicenses.filter(license => 
    license.client.toLowerCase().includes(globalSearch.toLowerCase()) ||
    license.product.toLowerCase().includes(globalSearch.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <Card 
              key={i}
              className={stat.target ? "cursor-pointer hover:shadow-md transition-all hover:-translate-y-1" : ""}
              onClick={() => stat.target && onNavigate && onNavigate(stat.target)}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg || 'bg-red-50'}`}>
                    <Icon className={`w-6 h-6 ${stat.color || 'text-[#E53935]'}`} />
                  </div>
                </div>
                <div className="mt-4 flex items-center text-sm">
                  {stat.trend === 'up' ? (
                    <ArrowUpRight className="w-4 h-4 text-green-500 mr-1" />
                  ) : stat.trend === 'down' ? (
                    <ArrowDownRight className="w-4 h-4 text-red-500 mr-1" />
                  ) : null}
                  <span className={stat.trend === 'up' ? 'text-green-600 font-medium' : stat.trend === 'down' ? 'text-red-600 font-medium' : 'text-gray-500 font-medium'}>
                    {stat.change}
                  </span>
                  <span className="text-gray-500 ml-2">{t('vsLastMonth')}</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>{t('monthlyActivity')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={activityData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                  <Tooltip 
                    cursor={{ fill: '#F3F4F6' }}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                  />
                  <Bar dataKey="active" name={t('active')} fill="#10B981" radius={[4, 4, 0, 0]} maxBarSize={40} />
                  <Bar dataKey="expired" name={t('expired')} fill="#EF4444" radius={[4, 4, 0, 0]} maxBarSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t('licenseStatus')}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center">
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-full space-y-3 mt-4">
              {pieData.map((item, index) => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                    <span className="text-gray-600">{item.name}</span>
                  </div>
                  <span className="font-medium text-gray-900">{item.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>{t('expiringSoon')}</CardTitle>
          <button className="text-sm font-medium text-[#E53935] hover:text-red-700">{t('viewAll')}</button>
        </CardHeader>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t('client')}</TableHead>
              <TableHead>{t('product')}</TableHead>
              <TableHead>{t('expirationDate')}</TableHead>
              <TableHead>{t('status')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredLicenses.length > 0 ? filteredLicenses.map((license) => (
              <TableRow key={license.id}>
                <TableCell className="font-medium">{license.client}</TableCell>
                <TableCell>{license.product}</TableCell>
                <TableCell>{license.date}</TableCell>
                <TableCell>
                  <Badge variant="warning">{t('expiringSoon')}</Badge>
                </TableCell>
              </TableRow>
            )) : (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-8 text-gray-500">{t('noLicensesFound')}</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
