'use client';

import { Users, Database, AlertCircle, ShieldCheck } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div className="space-y-8 animate-fade-in">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Admin Controls</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">Supervise the Jobify platform and moderate content.</p>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Users', value: '1,492', icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-100 dark:bg-indigo-900/30' },
          { label: 'Live Jobs', value: '384', icon: Database, color: 'text-blue-600', bg: 'bg-blue-100 dark:bg-blue-900/30' },
          { label: 'Spam Reports', value: '7', icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-100 dark:bg-red-900/30' },
          { label: 'System Status', value: 'Healthy', icon: ShieldCheck, color: 'text-emerald-600', bg: 'bg-emerald-100 dark:bg-emerald-900/30' }
        ].map((stat, i) => (
          <div key={i} className="glass-card p-6 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${stat.bg} ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Admin Actions */}
      <div className="glass-card p-6 border-slate-200 dark:border-slate-800">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Pending Flagged Jobs</h3>
        <table className="w-full text-left text-sm">
          <thead className="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-slate-800/50">
            <tr>
              <th className="px-4 py-3 rounded-tl-lg">Job Title</th>
              <th className="px-4 py-3">Company</th>
              <th className="px-4 py-3">Flags</th>
              <th className="px-4 py-3 rounded-tr-lg">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-slate-100 dark:border-slate-800">
              <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">Data Entry - Work From Home USA</td>
              <td className="px-4 py-3 text-slate-500 dark:text-slate-400">XYZ Quick Cash</td>
              <td className="px-4 py-3 text-red-600 font-medium">3 Reports</td>
              <td className="px-4 py-3 flex gap-2">
                <button className="px-3 py-1 bg-red-100 text-red-700 hover:bg-red-200 rounded-md text-xs font-semibold">Delete</button>
                <button className="px-3 py-1 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-md text-xs font-semibold">Ignore</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
