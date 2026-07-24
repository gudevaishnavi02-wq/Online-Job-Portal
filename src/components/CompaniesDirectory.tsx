import React, { useState } from 'react';
import { Building2, Globe, Star, Users, MapPin, Search, ExternalLink, Briefcase } from 'lucide-react';
import { Company, Job } from '../types';

interface CompaniesDirectoryProps {
  companies: Company[];
  jobs: Job[];
  onSelectCompanyJobs: (companyName: string) => void;
}

export const CompaniesDirectory: React.FC<CompaniesDirectoryProps> = ({
  companies,
  jobs,
  onSelectCompanyJobs
}) => {
  const [search, setSearch] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState<string>('all');

  const industries = Array.from(new Set(companies.map((c) => c.industry)));

  const filteredCompanies = companies.filter((company) => {
    const matchesSearch = company.name.toLowerCase().includes(search.toLowerCase()) ||
      company.industry.toLowerCase().includes(search.toLowerCase()) ||
      company.location.toLowerCase().includes(search.toLowerCase());
    const matchesIndustry = selectedIndustry === 'all' || company.industry === selectedIndustry;
    return matchesSearch && matchesIndustry;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6 text-left">
      
      {/* Directory Banner */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-3xl p-8 space-y-4 shadow-xl relative overflow-hidden">
        <div className="max-w-2xl space-y-2 relative z-10">
          <span className="text-xs font-black uppercase tracking-widest text-blue-400">
            Employer Showcase
          </span>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
            Explore Top Hiring Tech Companies
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm">
            Discover verified company cultures, employee ratings, engineering perks, and live open positions.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2 relative z-10">
          <div className="sm:col-span-8 flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search companies by name or industry..."
              className="w-full bg-transparent text-xs font-semibold focus:outline-none placeholder:text-slate-400 text-white"
            />
          </div>

          <div className="sm:col-span-4">
            <select
              value={selectedIndustry}
              onChange={(e) => setSelectedIndustry(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold text-white focus:outline-none"
            >
              <option value="all" className="text-slate-900">All Industries</option>
              {industries.map((ind) => (
                <option key={ind} value={ind} className="text-slate-900">
                  {ind}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Grid of Companies */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredCompanies.map((company) => {
          const openJobs = jobs.filter(
            (j) => j.companyName.toLowerCase() === company.name.toLowerCase()
          );

          return (
            <div
              key={company.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-xs hover:shadow-md transition-shadow"
            >
              {/* Company Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-2xl ${company.logoBg} ${company.logoColor} flex items-center justify-center font-black text-xl shadow-sm shrink-0`}>
                    {company.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-900 dark:text-white leading-tight">
                      {company.name}
                    </h3>
                    <p className="text-xs text-slate-500 font-bold">
                      {company.industry}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-800 text-xs font-black">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>{company.rating}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                {company.description}
              </p>

              {/* Perks Chips */}
              <div className="flex flex-wrap gap-1.5">
                {company.perks.slice(0, 3).map((perk) => (
                  <span
                    key={perk}
                    className="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                  >
                    ✦ {perk}
                  </span>
                ))}
              </div>

              {/* Footer Row */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-bold">
                <div className="flex items-center gap-3 text-slate-500">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    {company.location.split('•')[0]}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                    {company.employeesCount}
                  </span>
                </div>

                <button
                  onClick={() => onSelectCompanyJobs(company.name)}
                  className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:underline font-extrabold"
                >
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>View Jobs ({openJobs.length})</span>
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
