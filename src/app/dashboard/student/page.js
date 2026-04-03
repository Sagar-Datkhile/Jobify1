'use client';

import { 
  FileSearch, Target, TrendingUp, Calendar, ArrowUpRight, 
  MapPin, Briefcase, Bookmark, ChevronRight, MoreHorizontal 
} from 'lucide-react';
import Link from 'next/link';

export default function StudentDashboard() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 ease-in-out">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Welcome back, Jason
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium text-sm">
            Here's what happening with your job search today.
          </p>
        </div>
        <div className="flex gap-3">
          <Link href="/dashboard/student/resume" className="inline-flex items-center justify-center h-10 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-300 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-all">
            Upload new PDF
          </Link>
          <Link href="/jobs" className="inline-flex items-center justify-center h-10 px-4 py-2 bg-blue-600 rounded-xl text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-all">
            Find Matches
          </Link>
        </div>
      </div>

      {/* Stats Grid - Premium SaaS Style */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Active Applications', value: '12', trend: '+3 this week', positive: true, icon: Briefcase, color: "text-blue-600", bg: "bg-blue-100" },
          { label: 'Avg. ATS Match', value: '84%', trend: '+4% overall', positive: true, icon: Target, color: "text-emerald-600", bg: "bg-emerald-100" },
          { label: 'Resume Views', value: '28', trend: 'In last 7 days', positive: true, icon: TrendingUp, color: "text-purple-600", bg: "bg-purple-100" },
          { label: 'Upcoming Interviews', value: '2', trend: 'Next 3 days', positive: false, icon: Calendar, color: "text-amber-600", bg: "bg-amber-100" }
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow group flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <div className={`w-10 h-10 rounded-xl ${stat.bg} ${stat.color} dark:bg-slate-700 dark:text-white flex items-center justify-center shadow-inner`}>
                <stat.icon size={20} />
              </div>
              <ArrowUpRight size={20} className="text-slate-300 dark:text-slate-600 group-hover:text-blue-500 transition-colors" />
            </div>
            <div>
              <p className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight mb-1">{stat.value}</p>
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{stat.label}</p>
              <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold">
                <span className={stat.positive ? "text-emerald-600 dark:text-emerald-400" : "text-slate-500"}>
                  {stat.trend}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: AI Recommendations & Timeline */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* AI Job Recommendations */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden flex flex-col">
            <div className="p-6 border-b border-slate-100 dark:border-slate-700/50 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">AI Tailored Matches</h3>
                <p className="text-sm text-slate-500 font-medium">Auto-generated based on your 84% average ATS profile.</p>
              </div>
              <Link href="/dashboard/student/matches" className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors">
                View all
              </Link>
            </div>
            
            <div className="divide-y divide-slate-100 dark:divide-slate-700/50">
              {[
                { r: 'Frontend Engineer', c: 'Vercel', loc: 'Remote', m: 96, p: '$140k', a: 'V', clr: 'bg-black text-white' },
                { r: 'React Native Dev', c: 'Stripe', loc: 'New York', m: 89, p: '$150k', a: 'S', clr: 'bg-indigo-600 text-white' },
                { r: 'UI Developer', c: 'Notion', loc: 'San Francisco', m: 82, p: '$130k', a: 'N', clr: 'bg-slate-900 text-white' }
              ].map((job, idx) => (
                <div key={idx} className="p-6 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 group">
                  <div className="flex items-center gap-4">
                    <div className={`hidden sm:flex w-12 h-12 rounded-xl items-center justify-center font-bold text-lg shadow-sm ${job.clr}`}>
                      {job.a}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                        {job.r}
                      </h4>
                      <div className="flex items-center gap-3 mt-1 text-sm text-slate-500 font-medium">
                        <span className="text-slate-700 dark:text-slate-300">{job.c}</span>
                        <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                        <span className="flex items-center gap-1"><MapPin size={14}/>{job.loc}</span>
                        <span className="hidden md:flex items-center gap-1"><Briefcase size={14}/>{job.p}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="flex flex-col items-end">
                      <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">
                        {job.m}% Match
                      </span>
                    </div>
                    <button className="h-9 px-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg text-sm font-bold text-slate-700 dark:text-slate-300 hover:border-blue-500 transition-colors shadow-sm">
                      Apply
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Active Applications Status Table */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 dark:border-slate-700/50">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Applications</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500 font-bold dark:bg-slate-900/50">
                    <th className="px-6 py-4 border-b border-slate-100 dark:border-slate-800">Company & Role</th>
                    <th className="px-6 py-4 border-b border-slate-100 dark:border-slate-800">Status</th>
                    <th className="px-6 py-4 border-b border-slate-100 dark:border-slate-800">Date Applied</th>
                    <th className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-bold text-slate-900 dark:text-white">Linear</p>
                      <p className="text-sm font-medium text-slate-500">Sr. Frontend Eng</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-900/20 dark:border-amber-800/40">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span> Under Review
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-500">Oct 12, 2026</td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"><MoreHorizontal size={20}/></button>
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-bold text-slate-900 dark:text-white">Scale AI</p>
                      <p className="text-sm font-medium text-slate-500">React Developer</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-900/20 dark:border-blue-800/40">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Interview Setup
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-500">Oct 10, 2026</td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"><MoreHorizontal size={20}/></button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Mini Widgets */}
        <div className="space-y-6">
          
          {/* Quick AI Action Card */}
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
            <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12">
              <FileSearch size={100} />
            </div>
            <div className="relative z-10">
              <span className="inline-block px-2 py-1 text-xs font-bold bg-white/20 rounded mb-4">AI GENERATOR</span>
              <h3 className="text-xl font-bold mb-2">Auto Cover Letters</h3>
              <p className="text-blue-100 text-sm font-medium mb-6">Instantly create a personalized cover letter using your stored resume.</p>
              <button className="w-full h-10 bg-white text-blue-700 font-bold rounded-xl shadow-md hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
                Generate Now <ChevronRight size={16}/>
              </button>
            </div>
          </div>

          {/* Saved Jobs minimal list */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Bookmark size={18} className="text-blue-600" /> Bookmarks
              </h3>
              <Link href="/dashboard/student/saved" className="text-sm font-semibold text-slate-400 hover:text-blue-600 transition-colors">See all</Link>
            </div>
            <div className="space-y-4">
              {[
                { r: 'Software Engineer', c: 'Google' },
                { r: 'Frontend Specialist', c: 'Amazon' }
              ].map((b, i) => (
                <div key={i} className="flex flex-col gap-1 pb-4 border-b border-slate-100 dark:border-slate-700/50 last:border-0 last:pb-0">
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">{b.r}</h4>
                  <p className="text-xs font-medium text-slate-500">{b.c} • Remote</p>
                </div>
              ))}
            </div>
          </div>

          {/* Missing Skills Warning */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-red-200 dark:border-red-900/30 shadow-sm p-6 flex flex-col items-center text-center">
             <div className="w-12 h-12 bg-red-50 dark:bg-red-900/20 text-red-500 rounded-full flex items-center justify-center mb-4">
                <Target size={24}/>
             </div>
             <h3 className="text-md font-bold text-slate-900 dark:text-white mb-2">Skill Gap Detected</h3>
             <p className="text-sm text-slate-500 font-medium mb-4">60% of your saved jobs require <strong className="text-slate-700 dark:text-slate-300">GraphQL</strong>. Adding this to your resume will boost matches by 14%.</p>
             <Link href="/dashboard/student/skills" className="text-sm font-bold text-red-600 hover:text-red-700 transition-colors">Learn more about skill gaps →</Link>
          </div>

        </div>

      </div>
    </div>
  );
}
