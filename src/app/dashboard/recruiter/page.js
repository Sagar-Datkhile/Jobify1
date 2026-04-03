'use client';

import { 
  Users, Building, Zap, Briefcase, Plus, Filter, 
  MoreVertical, CheckCircle, XCircle, Search, Mail
} from 'lucide-react';
import Link from 'next/link';

export default function RecruiterDashboard() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 ease-in-out">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Company Dash
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium text-sm">
            Manage your active job postings and AI-ranked applicants.
          </p>
        </div>
        <div className="flex gap-3">
          <Link href="/dashboard/recruiter/analytics" className="inline-flex items-center justify-center h-10 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-300 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-all">
            View Analytics
          </Link>
          <button className="inline-flex items-center justify-center gap-2 h-10 px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl text-sm font-bold shadow-sm hover:bg-slate-800 dark:hover:bg-slate-200 transition-all">
            <Plus size={16}/> Post New Job
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Applicants', value: '428', trend: '+12% this week', icon: Users, color: "text-blue-600", bg: "bg-blue-100" },
          { label: 'Active Jobs', value: '8', trend: '3 closing soon', icon: Briefcase, color: "text-indigo-600", bg: "bg-indigo-100" },
          { label: 'AI Matches > 80%', value: '64', trend: 'High quality pool', icon: Zap, color: "text-emerald-600", bg: "bg-emerald-100" },
          { label: 'Interviews Scheduled', value: '12', trend: 'Next 7 days', icon: Building, color: "text-purple-600", bg: "bg-purple-100" }
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className={`w-10 h-10 rounded-xl ${stat.bg} ${stat.color} dark:bg-slate-700 dark:text-white flex items-center justify-center shadow-inner`}>
                <stat.icon size={20} />
              </div>
            </div>
            <div>
              <p className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight mb-1">{stat.value}</p>
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{stat.label}</p>
              <div className="mt-2 text-xs font-medium text-slate-400 dark:text-slate-500">
                {stat.trend}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left: Applicant Table */}
        <div className="col-span-1 lg:col-span-2">
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden flex flex-col h-full">
            <div className="p-6 border-b border-slate-100 dark:border-slate-700/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Applicants</h3>
              <div className="flex gap-2">
                <div className="flex items-center bg-slate-50 dark:bg-slate-900 rounded-lg px-3 py-1.5 border border-slate-200 dark:border-slate-700 focus-within:ring-2 focus-within:ring-blue-500 focus-within:bg-white transition-all">
                  <Search className="text-slate-400 mr-2" size={16} />
                  <input type="text" placeholder="Search names..." className="bg-transparent outline-none text-sm text-slate-900 dark:text-white w-32" />
                </div>
                <button className="p-2 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                  <Filter size={18} />
                </button>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-900/50 text-xs uppercase tracking-wider text-slate-500 font-bold">
                    <th className="px-6 py-4 border-b border-slate-100 dark:border-slate-800">Candidate</th>
                    <th className="px-6 py-4 border-b border-slate-100 dark:border-slate-800">Applied Role</th>
                    <th className="px-6 py-4 border-b border-slate-100 dark:border-slate-800">AI Match Score</th>
                    <th className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {[
                    { name: 'Sarah Jenkins', role: 'Frontend Engineer', exp: '4 yrs', score: 94, img: 'S' },
                    { name: 'David Chen', role: 'Product Manager', exp: '6 yrs', score: 88, img: 'D' },
                    { name: 'Maya Patel', role: 'UX Designer', exp: '3 yrs', score: 72, img: 'M' },
                    { name: 'Alex Thompson', role: 'Frontend Engineer', exp: '2 yrs', score: 55, img: 'A' },
                  ].map((app, i) => (
                    <tr key={i} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white shadow-sm ${i%2===0?'bg-indigo-500':'bg-blue-500'}`}>
                            {app.img}
                          </div>
                          <div>
                            <p className="font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors cursor-pointer">{app.name}</p>
                            <p className="text-xs font-semibold text-slate-500">{app.exp} Exp</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">{app.role}</p>
                      </td>
                      <td className="px-6 py-4">
                         <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold border ${app.score > 85 ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : app.score > 70 ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-red-50 text-red-700 border-red-200'}`}>
                           {app.score}% ATS Match
                         </span>
                      </td>
                      <td className="px-6 py-4 text-right flex items-center justify-end gap-2">
                         <button className="p-1.5 text-emerald-600 hover:bg-emerald-100 rounded-md transition-colors"><CheckCircle size={18}/></button>
                         <button className="p-1.5 text-red-600 hover:bg-red-100 rounded-md transition-colors"><XCircle size={18}/></button>
                         <button className="p-1.5 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors ml-1"><MoreVertical size={18}/></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* View all footer */}
            <div className="p-4 border-t border-slate-100 dark:border-slate-800 text-center mt-auto">
              <button className="text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors">Load more applicants</button>
            </div>
          </div>
        </div>

        {/* Right: Quick Actions / Active Jobs */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Zap size={120} />
            </div>
            <div className="relative z-10">
              <span className="inline-block px-2 py-1 text-xs font-bold bg-white/20 rounded mb-4">RECRUITER PRO</span>
              <h3 className="text-xl font-bold mb-2">Automated Sourcing</h3>
              <p className="text-indigo-200 text-sm font-medium mb-6">Let Jobify automatically email candidates who score above 90% on your ATS parameters.</p>
              <button className="w-full h-10 bg-indigo-500 hover:bg-indigo-400 text-white font-bold rounded-xl shadow-md transition-colors flex items-center justify-center gap-2">
                Enable Auto-Source
              </button>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm p-6 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Briefcase size={18} className="text-slate-500" /> Active Postings
              </h3>
            </div>
            <div className="space-y-4">
              <div className="flex flex-col gap-1 pb-4 border-b border-slate-100 dark:border-slate-700/50">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">Sr. Frontend Eng</h4>
                  <span className="text-xs font-bold text-slate-500 bg-slate-100 dark:bg-slate-700 px-2 rounded-full">142 Apps</span>
                </div>
                <p className="text-xs font-medium text-slate-500">Remote • Eng Dept</p>
              </div>
              <div className="flex flex-col gap-1 pb-4 border-b border-slate-100 dark:border-slate-700/50">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">Product Manager</h4>
                  <span className="text-xs font-bold text-slate-500 bg-slate-100 dark:bg-slate-700 px-2 rounded-full">89 Apps</span>
                </div>
                <p className="text-xs font-medium text-slate-500">San Francisco • Product Dept</p>
              </div>
            </div>
            <button className="mt-6 text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors w-full text-center">Manage all postings</button>
          </div>
        </div>

      </div>
    </div>
  );
}
