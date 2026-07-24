import React, { useState } from 'react';
import { 
  Bookmark, 
  MapPin, 
  Clock, 
  Sparkles, 
  Building2, 
  CheckCircle, 
  Send, 
  Share2, 
  Globe, 
  Users, 
  Star, 
  Award, 
  Briefcase, 
  ChevronRight,
  AlertCircle,
  FileCheck
} from 'lucide-react';
import { Job, Company, CandidateProfile } from '../types';
import { calculateSkillMatch } from '../utils/skillMatcher';

interface JobDetailsProps {
  job: Job;
  company?: Company;
  candidate: CandidateProfile;
  isSaved: boolean;
  hasApplied: boolean;
  onToggleSave: (jobId: string) => void;
  onOpenApplyModal: () => void;
}

export const JobDetails: React.FC<JobDetailsProps> = ({
  job,
  company,
  candidate,
  isSaved,
  hasApplied,
  onToggleSave,
  onOpenApplyModal
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'requirements' | 'benefits' | 'company'>('overview');
  const [copiedLink, setCopiedLink] = useState(false);

  const matchResult = calculateSkillMatch(job, candidate);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-6 shadow-sm text-left">
      
      {/* Top Banner & Header */}
      <div className="space-y-4 pb-6 border-b border-slate-100 dark:border-slate-800">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 rounded-2xl ${job.companyLogoBg} ${job.companyLogoColor} flex items-center justify-center font-black text-2xl shadow-md shrink-0`}>
              {job.companyName.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-slate-500 dark:text-slate-400">
                  {job.companyName}
                </span>
                {company && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-500">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    {company.rating}
                  </span>
                )}
              </div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-tight mt-0.5">
                {job.title}
              </h1>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handleShare}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-all text-xs font-bold flex items-center gap-1.5"
              title="Share Job"
            >
              <Share2 className="w-4 h-4" />
              <span>{copiedLink ? 'Link Copied!' : 'Share'}</span>
            </button>

            <button
              onClick={() => onToggleSave(job.id)}
              className={`p-2.5 rounded-xl border transition-all text-xs font-bold flex items-center gap-1.5 ${
                isSaved
                  ? 'bg-amber-50 text-amber-600 border-amber-300 dark:bg-amber-950/60 dark:text-amber-400 dark:border-amber-800'
                  : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>

            {hasApplied ? (
              <div className="px-4 py-2.5 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 font-extrabold text-xs flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                <span>Application Submitted</span>
              </div>
            ) : (
              <button
                id="job-details-apply-btn"
                onClick={onOpenApplyModal}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 shadow-md shadow-blue-600/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Send className="w-4 h-4" />
                <span>Apply Now</span>
              </button>
            )}
          </div>
        </div>

        {/* Quick Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Location & Mode
            </span>
            <span className="text-xs font-black text-slate-900 dark:text-white flex items-center gap-1 mt-0.5">
              <MapPin className="w-3.5 h-3.5 text-blue-500 shrink-0" />
              <span className="truncate">{job.location} ({job.workMode})</span>
            </span>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Job Type & Level
            </span>
            <span className="text-xs font-black text-slate-900 dark:text-white flex items-center gap-1 mt-0.5">
              <Briefcase className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
              <span>{job.type} • {job.experienceLevel}</span>
            </span>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Posted Date
            </span>
            <span className="text-xs font-black text-slate-900 dark:text-white flex items-center gap-1 mt-0.5">
              <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>{job.postedDate}</span>
            </span>
          </div>
        </div>
      </div>

      {/* AI Resume Skill Match Analysis Banner */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-900/10 via-indigo-900/10 to-purple-900/10 border border-blue-500/30 dark:border-blue-400/20 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-blue-600 text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white">
                AI Resume Match Score
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Calculated against candidate profile skills ({candidate.skills.length} skills indexed)
              </p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-2xl font-black text-blue-600 dark:text-blue-400">
              {matchResult.score}%
            </span>
          </div>
        </div>

        {/* Match Progress Bar */}
        <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
          <div
            className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full transition-all duration-500"
            style={{ width: `${matchResult.score}%` }}
          />
        </div>

        {/* Matching Skills vs Missing Skills Chips */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
          <div>
            <span className="block text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-1">
              ✓ Matching Skills ({matchResult.matchingSkills.length}):
            </span>
            <div className="flex flex-wrap gap-1">
              {matchResult.matchingSkills.map((s) => (
                <span
                  key={s}
                  className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-1">
              ! Skills to Highlight / Learn ({matchResult.missingSkills.length}):
            </span>
            <div className="flex flex-wrap gap-1">
              {matchResult.missingSkills.length > 0 ? (
                matchResult.missingSkills.map((s) => (
                  <span
                    key={s}
                    className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300"
                  >
                    {s}
                  </span>
                ))
              ) : (
                <span className="text-[10px] text-slate-400 font-semibold">None! You match all requirements.</span>
              )}
            </div>
          </div>
        </div>

        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 pt-1 italic">
          💡 {matchResult.recommendation}
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'overview'
              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
              : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Overview & Responsibilities
        </button>

        <button
          onClick={() => setActiveTab('requirements')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'requirements'
              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
              : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Requirements ({job.requirements.length})
        </button>

        <button
          onClick={() => setActiveTab('benefits')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'benefits'
              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
              : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Benefits & Perks
        </button>

        {company && (
          <button
            onClick={() => setActiveTab('company')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'company'
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            About Company
          </button>
        )}
      </div>

      {/* Tab Content Panels */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 dark:text-white mb-2">
              Role Description
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {job.description}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
              Key Responsibilities
            </h3>
            <ul className="space-y-2.5">
              {job.responsibilities.map((resp, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                  <span>{resp}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {activeTab === 'requirements' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
              Candidate Requirements
            </h3>
            <ul className="space-y-2.5">
              {job.requirements.map((req, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                  <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
              Required Technical Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {job.skillsRequired.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'benefits' && (
        <div className="space-y-4">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
            Compensation & Total Rewards
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {job.benefits.map((benefit, i) => (
              <div
                key={i}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 flex items-center gap-3 text-xs font-bold text-slate-800 dark:text-slate-200"
              >
                <div className="p-1.5 rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-400 shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'company' && company && (
        <div className="space-y-6">
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  {company.name}
                </h3>
                <p className="text-xs text-slate-500 font-semibold">
                  {company.industry} • {company.location}
                </p>
              </div>
              <a
                href={company.website}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Visit Website</span>
              </a>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {company.description}
            </p>

            <div className="flex items-center gap-6 text-xs font-bold text-slate-700 dark:text-slate-300 pt-2 border-t border-slate-200/60 dark:border-slate-700/60">
              <div className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-slate-400" />
                <span>{company.employeesCount} employees</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span>{company.rating} Rating ({company.reviewsCount} reviews)</span>
              </div>
            </div>
          </div>

          {/* Company Perks */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-2">
              Company Culture Perks
            </h4>
            <div className="flex flex-wrap gap-2">
              {company.perks.map((perk) => (
                <span
                  key={perk}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800"
                >
                  ✦ {perk}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Bottom Sticky Apply Footer */}
      {!hasApplied && (
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div>
            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Ready to take the next step?
            </span>
            <span className="text-xs font-black text-slate-900 dark:text-white">
              {job.title} at {job.companyName}
            </span>
          </div>

          <button
            onClick={onOpenApplyModal}
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-blue-600/30 transition-all hover:scale-105 active:scale-95"
          >
            <Send className="w-4 h-4" />
            <span>Apply Now ({matchResult.score}% Match)</span>
          </button>
        </div>
      )}

    </div>
  );
};
