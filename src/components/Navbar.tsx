import React from 'react';
import { Briefcase, Bookmark, Clock, Building2, User, Plus, Search, Sparkles } from 'lucide-react';
import { CandidateProfile } from '../types';

interface NavbarProps {
  activeTab: 'jobs' | 'companies' | 'saved' | 'applications';
  setActiveTab: (tab: 'jobs' | 'companies' | 'saved' | 'applications') => void;
  savedCount: number;
  applicationsCount: number;
  candidate: CandidateProfile;
  onOpenPostJob: () => void;
  onOpenProfile: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  savedCount,
  applicationsCount,
  candidate,
  onOpenPostJob,
  onOpenProfile,
  searchQuery,
  setSearchQuery
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => setActiveTab('jobs')}
              className="flex items-center gap-2.5 group text-left focus:outline-none"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-1">
                  Talent<span className="text-blue-600 dark:text-blue-400">Pulse</span>
                </span>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Online Job Portal
                </span>
              </div>
            </button>

            {/* Desktop Navigation Tabs */}
            <nav className="hidden md:flex items-center gap-1 bg-slate-100 dark:bg-slate-800/60 p-1 rounded-xl border border-slate-200/60 dark:border-slate-700/50">
              <button
                id="nav-tab-jobs"
                onClick={() => setActiveTab('jobs')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'jobs'
                    ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Briefcase className="w-4 h-4" />
                <span>Find Jobs</span>
              </button>

              <button
                id="nav-tab-companies"
                onClick={() => setActiveTab('companies')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'companies'
                    ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Building2 className="w-4 h-4" />
                <span>Companies</span>
              </button>

              <button
                id="nav-tab-saved"
                onClick={() => setActiveTab('saved')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'saved'
                    ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Bookmark className="w-4 h-4" />
                <span>Saved Jobs</span>
                {savedCount > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full text-[10px] font-extrabold bg-blue-100 text-blue-700 dark:bg-blue-900/60 dark:text-blue-300">
                    {savedCount}
                  </span>
                )}
              </button>

              <button
                id="nav-tab-applications"
                onClick={() => setActiveTab('applications')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'applications'
                    ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Clock className="w-4 h-4" />
                <span>Applications</span>
                {applicationsCount > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300">
                    {applicationsCount}
                  </span>
                )}
              </button>
            </nav>
          </div>

          {/* Quick Actions & Profile */}
          <div className="flex items-center gap-2.5">
            {/* Post a Job CTA Button */}
            <button
              id="post-job-cta-btn"
              onClick={onOpenPostJob}
              className="hidden lg:flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:opacity-90 transition-all shadow-sm"
            >
              <Plus className="w-4 h-4 text-blue-400 dark:text-blue-600" />
              <span>Post a Job</span>
            </button>

            {/* Candidate Profile Button */}
            <button
              id="user-profile-btn"
              onClick={onOpenProfile}
              className="flex items-center gap-2.5 p-1.5 pr-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/80 dark:hover:bg-slate-700/80 transition-all border border-slate-200 dark:border-slate-700"
              title="View Candidate Profile"
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 text-white flex items-center justify-center font-bold text-xs shadow-xs">
                {candidate.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="hidden sm:block text-left">
                <span className="block text-xs font-bold text-slate-900 dark:text-white leading-tight truncate max-w-[110px]">
                  {candidate.name}
                </span>
                <span className="block text-[10px] font-medium text-emerald-600 dark:text-emerald-400 leading-none">
                  ● Ready to Work
                </span>
              </div>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Bar */}
      <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 px-2 py-1.5 flex items-center justify-around text-xs font-bold">
        <button
          onClick={() => setActiveTab('jobs')}
          className={`flex flex-col items-center gap-0.5 py-1 px-2 rounded-lg ${
            activeTab === 'jobs' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500'
          }`}
        >
          <Briefcase className="w-4 h-4" />
          <span className="text-[10px]">Jobs</span>
        </button>

        <button
          onClick={() => setActiveTab('companies')}
          className={`flex flex-col items-center gap-0.5 py-1 px-2 rounded-lg ${
            activeTab === 'companies' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span className="text-[10px]">Companies</span>
        </button>

        <button
          onClick={() => setActiveTab('saved')}
          className={`flex flex-col items-center gap-0.5 py-1 px-2 rounded-lg relative ${
            activeTab === 'saved' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500'
          }`}
        >
          <Bookmark className="w-4 h-4" />
          <span className="text-[10px]">Saved ({savedCount})</span>
        </button>

        <button
          onClick={() => setActiveTab('applications')}
          className={`flex flex-col items-center gap-0.5 py-1 px-2 rounded-lg relative ${
            activeTab === 'applications' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span className="text-[10px]">Applied ({applicationsCount})</span>
        </button>

        <button
          onClick={onOpenPostJob}
          className="flex flex-col items-center gap-0.5 py-1 px-2 rounded-lg text-slate-900 dark:text-white"
        >
          <Plus className="w-4 h-4 text-blue-600" />
          <span className="text-[10px]">Post Job</span>
        </button>
      </div>
    </header>
  );
};
