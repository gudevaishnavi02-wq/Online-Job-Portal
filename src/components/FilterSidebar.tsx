import React from 'react';
import { SlidersHorizontal, RotateCcw, Check, Briefcase, MapPin, Award } from 'lucide-react';
import { JobFilterState, JobType, WorkMode, ExperienceLevel } from '../types';

interface FilterSidebarProps {
  filters: JobFilterState;
  setFilters: React.Dispatch<React.SetStateAction<JobFilterState>>;
  onResetFilters: () => void;
  categories: string[];
  totalResultsCount: number;
}

const JOB_TYPES: JobType[] = ['Full-time', 'Part-time', 'Contract', 'Internship'];
const WORK_MODES: WorkMode[] = ['Remote', 'Hybrid', 'On-site'];
const EXPERIENCE_LEVELS: ExperienceLevel[] = ['Entry Level', 'Mid Level', 'Senior', 'Lead / Executive'];

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  setFilters,
  onResetFilters,
  categories,
  totalResultsCount
}) => {

  const toggleCategory = (cat: string) => {
    setFilters((prev) => {
      const exists = prev.selectedCategories.includes(cat);
      return {
        ...prev,
        selectedCategories: exists
          ? prev.selectedCategories.filter((c) => c !== cat)
          : [...prev.selectedCategories, cat]
      };
    });
  };

  const toggleWorkMode = (mode: WorkMode) => {
    setFilters((prev) => {
      const exists = prev.selectedWorkModes.includes(mode);
      return {
        ...prev,
        selectedWorkModes: exists
          ? prev.selectedWorkModes.filter((m) => m !== mode)
          : [...prev.selectedWorkModes, mode]
      };
    });
  };

  const toggleJobType = (type: JobType) => {
    setFilters((prev) => {
      const exists = prev.selectedJobTypes.includes(type);
      return {
        ...prev,
        selectedJobTypes: exists
          ? prev.selectedJobTypes.filter((t) => t !== type)
          : [...prev.selectedJobTypes, type]
      };
    });
  };

  const toggleExperience = (exp: ExperienceLevel) => {
    setFilters((prev) => {
      const exists = prev.selectedExperienceLevels.includes(exp);
      return {
        ...prev,
        selectedExperienceLevels: exists
          ? prev.selectedExperienceLevels.filter((e) => e !== exp)
          : [...prev.selectedExperienceLevels, exp]
      };
    });
  };

  return (
    <aside className="w-full bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-6 shadow-sm">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 dark:text-white">
            Filters
          </h2>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            {totalResultsCount} jobs
          </span>
        </div>

        <button
          onClick={onResetFilters}
          className="flex items-center gap-1 text-[11px] font-bold text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          title="Reset All Filters"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Sort By Selector */}
      <div className="space-y-2">
        <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400">
          Sort Results By
        </label>
        <select
          value={filters.sortBy}
          onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value as any }))}
          className="w-full px-3 py-2 rounded-xl text-xs font-bold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
        >
          <option value="latest">Latest Posted</option>
          <option value="match-score">Highest Skill Match Score</option>
        </select>
      </div>

      {/* Work Setup (Remote / Hybrid / On-site) */}
      <div className="space-y-2.5">
        <label className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-slate-400">
          <MapPin className="w-3.5 h-3.5 text-blue-500" />
          <span>Work Setup</span>
        </label>
        <div className="space-y-1.5">
          {WORK_MODES.map((mode) => {
            const isChecked = filters.selectedWorkModes.includes(mode);
            return (
              <label
                key={mode}
                onClick={() => toggleWorkMode(mode)}
                className={`flex items-center justify-between p-2 rounded-xl text-xs font-bold cursor-pointer transition-all border ${
                  isChecked
                    ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border-blue-300 dark:border-blue-800'
                    : 'bg-transparent text-slate-700 dark:text-slate-300 border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                <span>{mode}</span>
                <div
                  className={`w-4 h-4 rounded-md flex items-center justify-center border transition-all ${
                    isChecked
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800'
                  }`}
                >
                  {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* Job Type (Full-time, Part-time, Contract, Internship) */}
      <div className="space-y-2.5">
        <label className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-slate-400">
          <Briefcase className="w-3.5 h-3.5 text-indigo-500" />
          <span>Job Type</span>
        </label>
        <div className="space-y-1.5">
          {JOB_TYPES.map((type) => {
            const isChecked = filters.selectedJobTypes.includes(type);
            return (
              <label
                key={type}
                onClick={() => toggleJobType(type)}
                className={`flex items-center justify-between p-2 rounded-xl text-xs font-bold cursor-pointer transition-all border ${
                  isChecked
                    ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border-indigo-300 dark:border-indigo-800'
                    : 'bg-transparent text-slate-700 dark:text-slate-300 border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                <span>{type}</span>
                <div
                  className={`w-4 h-4 rounded-md flex items-center justify-center border transition-all ${
                    isChecked
                      ? 'bg-indigo-600 border-indigo-600 text-white'
                      : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800'
                  }`}
                >
                  {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* Experience Level */}
      <div className="space-y-2.5">
        <label className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-slate-400">
          <Award className="w-3.5 h-3.5 text-emerald-500" />
          <span>Experience Level</span>
        </label>
        <div className="space-y-1.5">
          {EXPERIENCE_LEVELS.map((exp) => {
            const isChecked = filters.selectedExperienceLevels.includes(exp);
            return (
              <label
                key={exp}
                onClick={() => toggleExperience(exp)}
                className={`flex items-center justify-between p-2 rounded-xl text-xs font-bold cursor-pointer transition-all border ${
                  isChecked
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800'
                    : 'bg-transparent text-slate-700 dark:text-slate-300 border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                <span>{exp}</span>
                <div
                  className={`w-4 h-4 rounded-md flex items-center justify-center border transition-all ${
                    isChecked
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800'
                  }`}
                >
                  {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
              </label>
            );
          })}
        </div>
      </div>

    </aside>
  );
};
