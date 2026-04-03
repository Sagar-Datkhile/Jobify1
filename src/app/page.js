import Link from 'next/link';
import { 
  Search, MapPin, Briefcase, FileText, CheckCircle2, ArrowRight,
  TrendingUp, Sparkles, Building, ChevronRight, Play, LayoutGrid
} from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center w-full bg-slate-50 dark:bg-[#0B0F19] selection:bg-blue-600 selection:text-white">
      
      {/* 1. HERO SECTION (Two Column) */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 flex flex-col lg:flex-row items-center justify-between gap-16 relative">
        <div className="absolute top-0 right-0 -m-32 w-[600px] h-[600px] bg-blue-400/10 dark:bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="flex-1 lg:max-w-xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100/50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400 font-medium text-sm mb-6 border border-blue-200/50 dark:border-blue-500/20">
            <span className="flex h-2 w-2 rounded-full bg-blue-600"></span>
            Jobify Next-Gen AI 2.0 is Live
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1] mb-6">
            Land your next role, <br/>
            <span className="text-blue-600 dark:text-blue-500">intelligently.</span>
          </h1>
          
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 font-medium leading-relaxed max-w-lg">
            Jobify connects ambitious professionals with world-class companies using AI-driven matching, automated ATS analysis, and effortless tracking.
          </p>
          
          {/* Smart Search */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8 w-full">
            <div className="flex flex-col sm:flex-row flex-1 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200/60 dark:border-slate-700 focus-within:ring-2 focus-within:ring-blue-500/50 transition-all p-1">
              <div className="flex items-center flex-1 pr-4">
                <Search className="text-slate-400 ml-4 mr-2" size={20} />
                <input type="text" placeholder="Job title or skills..." className="w-full bg-transparent outline-none text-slate-900 dark:text-white h-12 text-sm font-medium placeholder-slate-400" />
              </div>
              <div className="hidden sm:block w-px h-8 bg-slate-200 dark:bg-slate-700 my-auto"></div>
              <div className="flex items-center flex-1 pr-2">
                <MapPin className="text-slate-400 ml-4 mr-2" size={20} />
                <input type="text" placeholder="Location..." className="w-full bg-transparent outline-none text-slate-900 dark:text-white h-12 text-sm font-medium placeholder-slate-400" />
              </div>
              <button className="h-12 px-6 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-all shadow-sm">
                Search
              </button>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-4 items-center">
            <Link href="/register" className="h-12 px-8 inline-flex items-center justify-center bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-medium rounded-2xl hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors">
              Get Started for Free
            </Link>
            <Link href="#how-it-works" className="h-12 px-6 inline-flex items-center justify-center gap-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-medium rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 shadow-sm transition-colors">
              <Play size={18} /> How it works
            </Link>
          </div>
        </div>

        {/* Right - Floating UI Cards Mockup */}
        <div className="flex-1 w-full relative h-[500px] lg:h-[600px] hidden md:block z-10">
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-100/50 to-transparent dark:from-blue-900/20 rounded-[2rem] border border-white/50 dark:border-slate-800/50 shadow-2xl overflow-hidden backdrop-blur-xl flex items-center justify-center">
            
            {/* Mock Job Card */}
            <div className="absolute top-10 left-10 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 w-80 animate-float">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-slate-900 dark:bg-white rounded-xl flex items-center justify-center">
                  <span className="text-white dark:text-slate-900 font-bold text-xl">N</span>
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">Product Designer</p>
                  <p className="text-sm text-slate-500 font-medium">Notion • Remote</p>
                </div>
              </div>
              <div className="flex gap-2 mb-4">
                <span className="text-xs font-semibold px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-md">$120k - $150k</span>
                <span className="text-xs font-semibold px-2 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-md flex items-center gap-1"><Sparkles size={12}/> 92% Match</span>
              </div>
              <div className="w-full bg-blue-600 py-2 rounded-xl text-white text-sm font-semibold text-center">One-Click Apply</div>
            </div>

            {/* Mock Timeline Card */}
            <div className="absolute bottom-16 right-10 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 w-72 animate-float" style={{ animationDelay: '1.5s' }}>
              <h4 className="font-bold text-slate-900 dark:text-white mb-4 text-sm flex items-center gap-2">
                <LayoutGrid size={16} className="text-blue-600"/> Application Status
              </h4>
              <div className="space-y-4 relative">
                <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-slate-100 dark:bg-slate-700 z-0"></div>
                <div className="flex gap-3 relative z-10 items-center">
                  <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center ring-4 ring-white dark:ring-slate-800">
                    <CheckCircle2 size={12} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">Interview Scheduled</p>
                    <p className="text-xs text-slate-500 font-medium">Stripe • Tomorrow, 2 PM</p>
                  </div>
                </div>
                <div className="flex gap-3 relative z-10 items-center">
                  <div className="w-6 h-6 rounded-full border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 flex items-center justify-center ring-4 ring-white dark:ring-slate-800">
                    <div className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600"></div>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-400 dark:text-slate-500">Selection</p>
                  </div>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* 2. TRUSTED COMPANIES LOGOS */}
      <section className="w-full px-4 py-10 border-y border-slate-200/60 dark:border-slate-800/60 bg-white/50 dark:bg-[#0B0F19]/50">
        <div className="max-w-6xl mx-auto flex flex-col items-center">
          <p className="text-sm font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-8">Trusted by teams at</p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {['Vercel', 'Linear', 'Stripe', 'Notion', 'Ramp'].map((company, i) => (
              <span key={i} className="text-xl md:text-2xl font-extrabold tracking-tighter text-slate-800 dark:text-slate-300 flex items-center gap-2">
                <Building size={24} /> {company}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED JOBS (Modern Grid) */}
      <section className="w-full bg-slate-50/50 dark:bg-[#0F1423] py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-2">
                Featured Opportunities
              </h2>
              <p className="text-slate-600 dark:text-slate-400 font-medium">Curated jobs from top tier companies hiring today.</p>
            </div>
            <Link href="/jobs" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors">
              Explore all roles <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { role: "Senior Frontend Engineer", comp: "Vercel", loc: "Remote", pay: "$140k", tag: "React", abbr: "V", color: "bg-black text-white" },
              { role: "Product Manager", comp: "Linear", loc: "San Francisco", pay: "$160k", tag: "Product", abbr: "L", color: "bg-indigo-600 text-white" },
              { role: "Data Scientist", comp: "Stripe", loc: "New York", pay: "$155k", tag: "Python", abbr: "S", color: "bg-purple-600 text-white" },
            ].map((job, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-800/80 p-6 rounded-2xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)] border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                <div className="flex justify-between items-start mb-5">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg shadow-sm ${job.color}`}>
                    {job.abbr}
                  </div>
                  <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-semibold uppercase tracking-wider">
                    {job.tag}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-tight mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {job.role}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 font-medium text-sm mb-6">{job.comp}</p>
                
                <div className="flex items-center gap-4 text-sm font-medium text-slate-600 dark:text-slate-400 mb-8 border-t border-slate-100 dark:border-slate-700/50 pt-4">
                  <span className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-900 px-2.5 py-1.5 rounded-lg"><MapPin size={16} className="text-slate-400"/> {job.loc}</span>
                  <span className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-900 px-2.5 py-1.5 rounded-lg"><Briefcase size={16} className="text-slate-400"/> {job.pay}</span>
                </div>
                
                <div className="flex gap-3">
                  <button className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all shadow-sm flex items-center justify-center gap-2">
                    Quick Apply
                  </button>
                  <button className="px-4 py-2.5 bg-transparent border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold rounded-xl transition-all">
                    Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section id="how-it-works" className="w-full bg-white dark:bg-[#0B0F19] py-24 border-y border-slate-200/60 dark:border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tight mb-4">
              Your workflow, simplified.
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 font-medium max-w-xl mx-auto">
              We've digitized the recruiting pipeline into three beautiful steps, completely managed in your Jobify dashboard.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-[2px] bg-slate-100 dark:bg-slate-800 -z-10"></div>
            
            <div className="flex flex-col items-center text-center group">
              <div className="w-24 h-24 bg-slate-50 dark:bg-slate-900 border-4 border-white dark:border-[#0B0F19] rounded-3xl shadow-lg flex items-center justify-center mb-6 group-hover:-translate-y-2 transition-transform duration-300">
                <FileText size={32} className="text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">1. Upload Resume</h3>
              <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed max-w-xs">Drop your PDF and let our AI parser extract your skills and calculate your ATS viability instantly.</p>
            </div>

            <div className="flex flex-col items-center text-center group">
              <div className="w-24 h-24 bg-slate-50 dark:bg-slate-900 border-4 border-white dark:border-[#0B0F19] rounded-3xl shadow-lg flex items-center justify-center mb-6 group-hover:-translate-y-2 transition-transform duration-300">
                <Sparkles size={32} className="text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">2. Get AI Matched</h3>
              <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed max-w-xs">Our algorithm ranks you against every active job to find the highest probability of an interview request.</p>
            </div>

            <div className="flex flex-col items-center text-center group">
              <div className="w-24 h-24 bg-slate-50 dark:bg-slate-900 border-4 border-white dark:border-[#0B0F19] rounded-3xl shadow-lg flex items-center justify-center mb-6 group-hover:-translate-y-2 transition-transform duration-300">
                <TrendingUp size={32} className="text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">3. Apply & Track</h3>
              <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed max-w-xs">Send 1-click applications and track your real-time status as recruiters review your profile.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA SECTION */}
      <section className="w-full max-w-6xl mx-auto px-4 py-24">
        <div className="bg-slate-900 dark:bg-blue-900 overflow-hidden relative rounded-[2rem] p-10 md:p-20 text-center shadow-2xl">
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/30 to-purple-600/10 mix-blend-overlay"></div>
          
          <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-6">
              Ready to find your dream role?
            </h2>
            <p className="text-lg text-slate-300 font-medium mb-10 w-full max-w-xl">
              Create an account in 30 seconds. No credit card required. Experience the smartest way to manage your tech career.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
              <Link href="/register" className="h-14 px-8 inline-flex items-center justify-center bg-white text-slate-900 font-bold rounded-2xl hover:scale-105 shadow-xl transition-all">
                Create Free Account
              </Link>
              <Link href="/login" className="h-14 px-8 inline-flex items-center justify-center bg-slate-800 border border-slate-700 text-white font-bold rounded-2xl hover:bg-slate-700 transition-all">
                Sign In
              </Link>
            </div>
            <p className="text-sm text-slate-400 mt-6 font-medium tracking-wide">Join 10,000+ developers hired last month.</p>
          </div>
        </div>
      </section>

      {/* 6. MODERN FOOTER */}
      <footer className="w-full bg-white dark:bg-[#0B0F19] border-t border-slate-200 dark:border-slate-800 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            <div className="col-span-2 md:col-span-1">
              <span className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4 block">
                Jobify<span className="text-blue-600">.</span>
              </span>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                The modern, AI-powered platform for ambitious professionals building incredible software.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-4">Product</h4>
              <ul className="space-y-3 text-sm font-medium text-slate-500 dark:text-slate-400">
                <li><Link href="/" className="hover:text-blue-600 transition-colors">Features</Link></li>
                <li><Link href="/" className="hover:text-blue-600 transition-colors">Integrations</Link></li>
                <li><Link href="/" className="hover:text-blue-600 transition-colors">Pricing</Link></li>
                <li><Link href="/" className="hover:text-blue-600 transition-colors">Changelog</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-4">Company</h4>
              <ul className="space-y-3 text-sm font-medium text-slate-500 dark:text-slate-400">
                <li><Link href="/" className="hover:text-blue-600 transition-colors">About Us</Link></li>
                <li><Link href="/" className="hover:text-blue-600 transition-colors">Careers</Link></li>
                <li><Link href="/" className="hover:text-blue-600 transition-colors">Blog</Link></li>
                <li><Link href="/" className="hover:text-blue-600 transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white mb-4">Legal</h4>
              <ul className="space-y-3 text-sm font-medium text-slate-500 dark:text-slate-400">
                <li><Link href="/" className="hover:text-blue-600 transition-colors">Privacy Policy</Link></li>
                <li><Link href="/" className="hover:text-blue-600 transition-colors">Terms of Service</Link></li>
                <li><Link href="/" className="hover:text-blue-600 transition-colors">Cookie Policy</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-200 dark:border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">© 2026 Jobify Inc. All rights reserved.</p>
            <div className="flex items-center gap-4">
               {/* Minimal social icons can go here */}
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
