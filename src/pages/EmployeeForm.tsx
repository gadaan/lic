import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

type EmployeeFormProps = {
  onNavigate: (page: string) => void;
};

export function EmployeeForm({ onNavigate }: EmployeeFormProps) {
  const [isActive, setIsActive] = useState(true);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => onNavigate('employees')}
          className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Add Employee</h1>
          <p className="text-sm text-gray-500 mt-1">Create a new employee profile.</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Employee Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <Input placeholder="Jane Doe" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Professional Email</label>
              <Input type="email" placeholder="jane.doe@licensepro.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
              <select className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-[#E53935] focus:outline-none focus:ring-1 focus:ring-[#E53935]">
                <option>Select a role...</option>
                <option>Administrator</option>
                <option>Support Agent</option>
                <option>Sales Manager</option>
                <option>Account Executive</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
              <select className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-[#E53935] focus:outline-none focus:ring-1 focus:ring-[#E53935]">
                <option>Select a department...</option>
                <option>IT</option>
                <option>Support</option>
                <option>Sales</option>
                <option>Management</option>
              </select>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-100 space-y-4">
            <h3 className="text-sm font-medium text-gray-900">Options</h3>
            
            <label className="flex items-center gap-3 cursor-pointer">
              <div className="relative">
                <input 
                  type="checkbox" 
                  className="sr-only" 
                  checked={isActive}
                  onChange={() => setIsActive(!isActive)}
                />
                <div className={`block w-10 h-6 rounded-full transition-colors ${isActive ? 'bg-[#E53935]' : 'bg-gray-300'}`}></div>
                <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${isActive ? 'transform translate-x-4' : ''}`}></div>
              </div>
              <div className="text-sm">
                <p className="font-medium text-gray-900">Active Employee</p>
                <p className="text-gray-500">Employee can access the dashboard and manage resources.</p>
              </div>
            </label>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => onNavigate('employees')}>Cancel</Button>
        <Button onClick={() => onNavigate('employees')}>Save Employee</Button>
      </div>
    </div>
  );
}
