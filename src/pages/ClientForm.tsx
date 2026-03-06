import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

type ClientFormProps = {
  onNavigate: (page: string) => void;
};

export function ClientForm({ onNavigate }: ClientFormProps) {
  const [isActive, setIsActive] = useState(true);
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => onNavigate('clients')}
          className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Add Client</h1>
          <p className="text-sm text-gray-500 mt-1">Create a new client profile.</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Client Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <Input placeholder="John Doe" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
              <Input placeholder="Acme Corp" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Professional Email</label>
              <Input type="email" placeholder="john@acme.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <Input type="tel" placeholder="+1 (555) 000-0000" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
              <Input placeholder="123 Business Rd, Suite 100, City, Country" />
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
                <p className="font-medium text-gray-900">Active Client</p>
                <p className="text-gray-500">Client can access the portal and use licenses.</p>
              </div>
            </label>

            <label className="flex items-start gap-3 cursor-pointer mt-4">
              <div className="flex items-center h-5">
                <input 
                  type="checkbox" 
                  className="w-4 h-4 text-[#E53935] border-gray-300 rounded focus:ring-[#E53935]"
                  checked={notifications}
                  onChange={() => setNotifications(!notifications)}
                />
              </div>
              <div className="text-sm">
                <p className="font-medium text-gray-900">Enable Notifications</p>
                <p className="text-gray-500">Send email alerts for expiring licenses.</p>
              </div>
            </label>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => onNavigate('clients')}>Cancel</Button>
        <Button onClick={() => onNavigate('clients')}>Save Client</Button>
      </div>
    </div>
  );
}
