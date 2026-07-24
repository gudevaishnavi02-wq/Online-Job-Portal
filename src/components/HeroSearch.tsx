import React, { useState, useRef, useEffect } from 'react';
import { Search, MapPin, Sparkles, SlidersHorizontal, TrendingUp, Briefcase, X, ChevronDown, Building2 } from 'lucide-react';

interface HeroSearchProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  locationQuery: string;
  setLocationQuery: (l: string) => void;
  selectedCategories: string[];
  toggleCategory: (category: string) => void;
  totalJobsCount: number;
  filteredJobsCount: number;
  onToggleMobileFilters: () => void;
}

const POPULAR_JOB_ROLES = [
  { role: 'Software Developer', category: 'Engineering' },
  { role: 'Software Testing (QA)', category: 'Testing & QA' },
  { role: 'HR Executive', category: 'Human Resources' },
  { role: 'DevOps Engineer', category: 'DevOps & Cloud' },
  { role: 'Full Stack Developer', category: 'Engineering' },
  { role: 'Frontend Engineer', category: 'Engineering' },
  { role: 'Backend Developer', category: 'Engineering' },
  { role: 'UI/UX Designer', category: 'Design' },
  { role: 'Data Scientist', category: 'Data Science' },
  { role: 'Cloud Platform Architect', category: 'DevOps & Cloud' },
  { role: 'Product Manager', category: 'Product' }
];

const POPULAR_CITIES = [
  { city: 'Hyderabad', country: 'Telangana, India' },
  { city: 'Bengaluru', country: 'Karnataka, India' },
  { city: 'Chennai', country: 'Tamil Nadu, India' },
  { city: 'Mumbai', country: 'Maharashtra, India' },
  { city: 'Delhi NCR', country: 'Delhi / Gurgaon / Noida, India' },
  { city: 'Pune', country: 'Maharashtra, India' },
  { city: 'Kolkata', country: 'West Bengal, India' },
  { city: 'Ahmedabad', country: 'Gujarat, India' },
  { city: 'Remote', country: 'India & Worldwide' }
];

const POPULAR_CATEGORIES = [
  'Engineering',
  'Testing & QA',
  'Human Resources',
  'DevOps & Cloud',
  'Design',
  'Data Science'
];

export const HeroSearch: React.FC<HeroSearchProps> = ({
  searchQuery,
  setSearchQuery,
  locationQuery,
  setLocationQuery,
  selectedCategories,
  toggleCategory,
  totalJobsCount,
  filteredJobsCount,
  onToggleMobileFilters
}) => {
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [showCityDropdown, setShowCityDropdown] = useState(false);

  const roleDropdownRef = useRef<HTMLDivElement>(null);
  const cityDropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (roleDropdownRef.current && !roleDropdownRef.current.contains(event.target as Node)) {
        setShowRoleDropdown(false);
      }
      if (cityDropdownRef.current && !cityDropdownRef.current.contains(event.target as Node)) {
        setShowCityDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter job roles based on search input
  const filteredRoles = POPULAR_JOB_ROLES.filter(item =>
    item.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Filter cities based on location input
  const filteredCities = POPULAR_CITIES.filter(item =>
    item.city.toLowerCase().includes(locationQuery.toLowerCase()) ||
    item.country.toLowerCase().includes(locationQuery.toLowerCase())
  );

  const handleSelectRole = (roleName: string) => {
    setSearchQuery(roleName);
    setShowRoleDropdown(false);
  };

  const handleSelectCity = (cityName: string) => {
    setLocationQuery(cityName);
    setShowCityDropdown(false);
  };

  return (
    <div className="bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 text-white pt-10 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Subtle Background Glow Accent */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10 text-center space-y-6">
        
        {/* Top Tagline Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-xs font-semibold backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
          <span>Over {totalJobsCount}+ Verified Opportunities • Real Technical & HR Requirements</span>
        </div>

        {/* Main Heading */}
        <div className="space-y-3">
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white max-w-3xl mx-auto leading-tight">
            Find Your Next <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">Dream Career</span> Opportunity
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto font-normal">
            Discover top positions at tech leaders like Wipro, Accenture, TCS, IBM, NVIDIA, Stripe, Linear & Vercel.
          </p>
        </div>

        {/* Search Bar Input Container */}
        <div className="bg-white dark:bg-slate-900 p-2 sm:p-3 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-2 text-left relative z-30">
          
          {/* Keyword Field with Job Role Dropdown List */}
          <div ref={roleDropdownRef} className="md:col-span-5 relative">
            <div 
              className="flex items-center gap-3 px-3 py-2 bg-slate-50 dark:bg-slate-800/80 rounded-xl border border-slate-200/60 dark:border-slate-700/60 focus-within:border-blue-500 transition-colors"
            >
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => {
                  setShowRoleDropdown(true);
                  setShowCityDropdown(false);
                }}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowRoleDropdown(true);
                }}
                placeholder="Search job roles (Software Dev, QA, HR, DevOps)..."
                className="w-full bg-transparent text-sm font-medium focus:outline-none placeholder:text-slate-400 text-slate-900 dark:text-white"
              />
              {searchQuery ? (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setShowRoleDropdown(!showRoleDropdown);
                    setShowCityDropdown(false);
                  }}
                  className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Role Dropdown Suggestions List */}
            {showRoleDropdown && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl py-2 z-50 max-h-72 overflow-y-auto">
                <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
                  <span>Suggested Job Roles</span>
                  <span className="text-blue-500 text-[10px] font-normal">{filteredRoles.length} roles</span>
                </div>

                {filteredRoles.length > 0 ? (
                  <div className="divide-y divide-slate-100 dark:divide-slate-800/40">
                    {filteredRoles.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSelectRole(item.role)}
                        className="w-full text-left px-3.5 py-2.5 hover:bg-blue-50 dark:hover:bg-slate-800/80 transition-colors flex items-center justify-between group"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-lg bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                            <Briefcase className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                              {item.role}
                            </p>
                            <p className="text-[10px] text-slate-500 dark:text-slate-400">
                              {item.category}
                            </p>
                          </div>
                        </div>
                        <span className="text-[11px] font-medium text-slate-400 group-hover:text-blue-500 transition-colors">
                          Select →
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 text-center text-xs text-slate-400">
                    No matching roles found for "{searchQuery}"
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Location Field with City Dropdown */}
          <div ref={cityDropdownRef} className="md:col-span-4 relative">
            <div className="flex items-center gap-3 px-3 py-2 bg-slate-50 dark:bg-slate-800/80 rounded-xl border border-slate-200/60 dark:border-slate-700/60 focus-within:border-blue-500 transition-colors">
              <MapPin className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                type="text"
                value={locationQuery}
                onFocus={() => {
                  setShowCityDropdown(true);
                  setShowRoleDropdown(false);
                }}
                onChange={(e) => {
                  setLocationQuery(e.target.value);
                  setShowCityDropdown(true);
                }}
                placeholder="Search City (Hyderabad, Bengaluru, Chennai, Mumbai, Delhi)..."
                className="w-full bg-transparent text-sm font-medium focus:outline-none placeholder:text-slate-400 text-slate-900 dark:text-white"
              />
              {locationQuery ? (
                <button 
                  onClick={() => setLocationQuery('')}
                  className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setShowCityDropdown(!showCityDropdown);
                    setShowRoleDropdown(false);
                  }}
                  className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* City Dropdown Suggestions List */}
            {showCityDropdown && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl py-2 z-50 max-h-72 overflow-y-auto">
                <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 dark:border-slate-800/60 flex items-center justify-between">
                  <span>Popular Tech Cities</span>
                  <span className="text-emerald-500 text-[10px] font-normal">{filteredCities.length} cities</span>
                </div>

                {filteredCities.length > 0 ? (
                  <div className="divide-y divide-slate-100 dark:divide-slate-800/40">
                    {filteredCities.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSelectCity(item.city)}
                        className="w-full text-left px-3.5 py-2.5 hover:bg-emerald-50 dark:hover:bg-slate-800/80 transition-colors flex items-center justify-between group"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-lg bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                            <MapPin className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                              {item.city}
                            </p>
                            <p className="text-[10px] text-slate-500 dark:text-slate-400">
                              {item.country}
                            </p>
                          </div>
                        </div>
                        <span className="text-[11px] font-medium text-slate-400 group-hover:text-emerald-500 transition-colors">
                          Filter →
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 text-center text-xs text-slate-400">
                    No cities matching "{locationQuery}"
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Search CTA & Mobile Filter Toggle */}
          <div className="md:col-span-3 flex items-center gap-2">
            <button
              onClick={onToggleMobileFilters}
              className="lg:hidden p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 transition-colors flex items-center justify-center shrink-0 border border-slate-200 dark:border-slate-700"
              title="Open Filters"
            >
              <SlidersHorizontal className="w-5 h-5" />
            </button>

            <button
              id="hero-search-submit-btn"
              onClick={() => {
                setShowRoleDropdown(false);
                setShowCityDropdown(false);
              }}
              className="w-full py-3 px-5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md shadow-blue-600/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Search className="w-4 h-4" />
              <span>Search Jobs</span>
            </button>
          </div>

        </div>

        {/* Quick Search Chips Section */}
        <div className="space-y-2">
          {/* Popular Job Roles */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="text-slate-400 font-semibold mr-1 flex items-center gap-1">
              <Briefcase className="w-3.5 h-3.5 text-blue-400" />
              Popular Roles:
            </span>
            {['Software Developer', 'Software Testing', 'HR Executive', 'DevOps Engineer', 'Full Stack'].map((role) => (
              <button
                key={role}
                onClick={() => setSearchQuery(role)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                  searchQuery.toLowerCase().includes(role.toLowerCase())
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-800/90 text-blue-300 hover:bg-blue-900/60 hover:text-white border border-blue-500/30'
                }`}
              >
                {role}
              </button>
            ))}
          </div>

          {/* Popular Cities */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="text-slate-400 font-semibold mr-1 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              Top Cities:
            </span>
            {['Hyderabad', 'Bengaluru', 'Chennai', 'Mumbai', 'Delhi NCR', 'Pune', 'Kolkata', 'Remote'].map((city) => (
              <button
                key={city}
                onClick={() => setLocationQuery(city)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                  locationQuery.toLowerCase().includes(city.toLowerCase())
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-800/90 text-emerald-300 hover:bg-emerald-900/60 hover:text-white border border-emerald-500/30'
                }`}
              >
                {city}
              </button>
            ))}
          </div>

          {/* Popular Categories */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs pt-1">
            <span className="text-slate-400 font-semibold mr-1 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5 text-indigo-400" />
              Categories:
            </span>
            {POPULAR_CATEGORIES.map((cat) => {
              const isSelected = selectedCategories.includes(cat);
              return (
                <button
                  key={cat}
                  onClick={() => toggleCategory(cat)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                    isSelected
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 border border-slate-700/60'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};


