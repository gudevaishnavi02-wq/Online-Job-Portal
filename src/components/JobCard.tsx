import React from 'react';
import { Bookmark, MapPin, Clock, Sparkles, Building2, CheckCircle, ArrowRight } from 'lucide-react';
import { Job, CandidateProfile } from '../types';
import { calculateSkillMatch } from '../utils/skillMatcher';

interface JobCardProps {
  job: Job;
  isSelected: boolean;
  isSaved: boolean;
  hasApplied: boolean;
  candidate: CandidateProfile;
  onSelect: (job: Job) => void;
  onToggleSave: (jobId: string, e: React.MouseEvent) => void;
  onQuickApply: (job: Job, e: React.MouseEvent) => void;
}

export const JobCard: React.FC<JobCardProps> = ({
  job,
  isSelected,
  isSaved,
  hasApplied,
  candidate,
  onSelect,
  onToggleSave,
  onQuickApply
}) => {
  const matchResult = calculateSkillMatch(job, candidate);

  // Match score color badge
  let matchBadgeColor = 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';
  if (matchResult.score < 65) {
    matchBadgeColor = 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-800';
  }

  return (
    <div
      onClick={() => onSelect(job)}
      className={`group relative p-5 rounded-2xl border transition-all duration-200 cursor-pointer text-left ${
        isSelected
          ? 'bg-blue-50/50 dark:bg-blue-950/20 border-blue-500 shadow-md ring-2 ring-blue-500/20'
          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-md'
      }`}
    >
      {/* Top Banner Row: Logo, Company Name, Save Button */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-2xl ${job.companyLogoBg} ${job.companyLogoColor} flex items-center justify-center font-black text-lg shadow-sm shrink-0`}>
            {job.companyName.substring(0, 2).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                {job.companyName}
              </span>
              {job.featured && (
                <span className="px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider bg-blue-100 text-blue-700 dark:bg-blue-900/60 dark:text-blue-300">
                  Featured
                </span>
              )}
              {job.urgent && (
                <span className="px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider bg-rose-100 text-rose-700 dark:bg-rose-900/60 dark:text-rose-300">
                  Urgent Hiring
                </span>
              )}
            </div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug mt-0.5">
              {job.title}
            </h3>
          </div>
        </div>

        {/* Bookmark / Save Button */}
        <button
          onClick={(e) => onToggleSave(job.id, e)}
          className={`p-2 rounded-xl transition-all border ${
            isSaved
              ? 'bg-amber-50 text-amber-600 border-amber-300 dark:bg-amber-950/60 dark:text-amber-400 dark:border-amber-700'
              : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 border-transparent hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
          title={isSaved ? 'Remove from Saved' : 'Save Job'}
        >
          <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Meta Specs Pill Row */}
      <div className="flex flex-wrap items-center gap-2 my-3 text-xs font-semibold text-slate-600 dark:text-slate-300">
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
          <MapPin className="w-3.5 h-3.5 text-slate-400" />
          {job.location} ({job.workMode})
        </span>

        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
          {job.type}
        </span>
      </div>

      {/* Key Skills Pills */}
      <div className="flex flex-wrap items-center gap-1.5 mb-4">
        {job.skillsRequired.slice(0, 4).map((skill) => (
          <span
            key={skill}
            className="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border border-slate-200/50 dark:border-slate-700/50"
          >
            {skill}
          </span>
        ))}
        {job.skillsRequired.length > 4 && (
          <span className="text-[11px] font-bold text-slate-400">
            +{job.skillsRequired.length - 4} more
          </span>
        )}
      </div>

      {/* Bottom Footer: Match Score, Posted Time, and Action Button */}
      <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
        
        {/* Match Score */}
        <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${matchBadgeColor}`}>
          <Sparkles className="w-3.5 h-3.5" />
          <span>{matchResult.score}% Skill Match</span>
        </div>

        {/* Action Button or Applied Badge */}
        <div className="flex items-center gap-2">
          {hasApplied ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 font-bold text-xs">
              <CheckCircle className="w-4 h-4" />
              <span>Applied</span>
            </span>
          ) : (
            <button
              onClick={(e) => onQuickApply(job, e)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-bold text-xs hover:bg-blue-600 dark:hover:bg-blue-400 dark:hover:text-white transition-all shadow-xs"
            >
              <span>Quick Apply</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

      </div>

    </div>
  );
};
