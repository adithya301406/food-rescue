
import React from 'react';
import { ImpactStats, Donation, User, UserRole, DonationStatus } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

interface AdminDashboardProps {
  stats: ImpactStats;
  donations: Donation[];
  users: User[];
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ stats, donations, users }) => {
  const chartData = [
    { name: 'Mon', meals: 450 },
    { name: 'Tue', meals: 620 },
    { name: 'Wed', meals: 810 },
    { name: 'Thu', meals: 550 },
    { name: 'Fri', meals: 940 },
    { name: 'Sat', meals: 1200 },
    { name: 'Sun', meals: 1100 },
  ];

  const statCards = [
    { label: 'Meals Served', value: stats.mealsServed, icon: 'fa-heart', color: 'emerald' },
    { label: 'Food Saved (kg)', value: stats.foodSavedKg, icon: 'fa-leaf', color: 'teal' },
    { label: 'Active Donors', value: stats.activeDonors, icon: 'fa-building', color: 'blue' },
    { label: 'Receiving NGOs', value: stats.activeReceivers, icon: 'fa-hands-holding-child', color: 'indigo' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Admin Control Center</h2>
        <p className="text-slate-500">Global overview of FoodShare platform operations.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, idx) => (
          <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <div className={`text-${card.color}-600 mb-3`}>
              <i className={`fa-solid ${card.icon} text-2xl`}></i>
            </div>
            <div className="text-2xl font-black text-slate-900">{card.value.toLocaleString()}</div>
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">{card.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-6">Meals Delivered (Weekly)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  cursor={{ fill: '#f8fafc' }}
                />
                <Bar dataKey="meals" fill="#10b981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-6">Live Operations</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></div>
                <span className="text-sm font-semibold text-slate-700">Pending Pickups</span>
              </div>
              <span className="font-bold">{donations.filter(d => d.status === DonationStatus.PENDING).length}</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                <span className="text-sm font-semibold text-slate-700">In Transit</span>
              </div>
              <span className="font-bold">{donations.filter(d => d.status === DonationStatus.PICKED_UP).length}</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                <span className="text-sm font-semibold text-slate-700">Completed Today</span>
              </div>
              <span className="font-bold">{donations.filter(d => d.status === DonationStatus.DELIVERED).length}</span>
            </div>
          </div>
          <div className="mt-8">
             <button className="w-full bg-slate-900 text-white py-3 rounded-2xl font-bold hover:bg-black transition-colors">
               Generate Full Report
             </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
          <h3 className="font-bold text-slate-800">User Management</h3>
          <span className="text-xs font-semibold text-slate-500">{users.length} Users Total</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                <th className="px-6 py-4">User / Organization</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Location</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {users.map(u => (
                <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-bold text-slate-900">{u.organization || u.name}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600 font-medium text-xs">
                      {u.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-500">{u.location.address}</td>
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-1.5 text-emerald-600 font-bold text-xs">
                      <i className="fa-solid fa-circle text-[8px]"></i>
                      Verified
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
