import Link from 'next/link';
import { Shield, Users, Database, AlertTriangle } from 'lucide-react';

export default function AdminLayout({ children }) {
  return (
    <div className="flex flex-1 overflow-hidden bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
      <aside className="w-64 hidden lg:flex flex-col bg-slate-900 text-slate-300 p-4 sticky top-20 h-[calc(100vh-5rem)]">
        <div className="mb-8 px-4 flex items-center gap-2 text-white">
          <Shield size={20} className="text-indigo-400" />
          <h2 className="text-sm font-bold uppercase tracking-wider">Admin Portal</h2>
        </div>
        
        <nav className="flex-1 space-y-2">
          <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-indigo-600/20 text-indigo-400 font-medium">
            <Shield size={20} />
            Platform Overview
          </Link>
          <Link href="/admin/users" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 hover:text-white transition-colors">
            <Users size={20} />
            Manage Users
          </Link>
          <Link href="/admin/jobs" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 hover:text-white transition-colors">
            <Database size={20} />
            All Jobs Database
          </Link>
          <Link href="/admin/reports" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 text-red-400 hover:text-red-300 transition-colors">
            <AlertTriangle size={20} />
            Spam Reports
          </Link>
        </nav>
      </aside>

      <main className="flex-1 overflow-y-auto w-full p-4 lg:p-8 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
