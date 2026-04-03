import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed w-full top-0 z-50 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/">
            <span className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Jobify<span className="text-blue-600">.</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            <Link href="/jobs" className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              Find Jobs
            </Link>
            <Link href="/companies" className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              Companies
            </Link>
            <Link href="/features" className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              Features
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/login" className="hidden md:block px-5 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors">
            Log in
          </Link>
          <Link href="/register" className="px-5 py-2.5 text-sm font-medium bg-blue-600 text-white rounded-full hover:bg-blue-700 shadow-[0_1px_8px_rgba(37,99,235,0.4)] transition-all duration-300 hover:shadow-[0_4px_16px_rgba(37,99,235,0.5)]">
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
}
