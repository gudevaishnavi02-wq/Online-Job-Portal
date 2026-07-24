import React, { useState } from 'react';
import { X, Send, FileText, CheckCircle2, DollarSign, User, Sparkles, Upload } from 'lucide-react';
import { Job, CandidateProfile } from '../types';

interface ApplyModalProps {
  job: Job;
  candidate: CandidateProfile;
  onClose: () => void;
  onSubmitApplication: (applicationData: {
    jobId: string;
    jobTitle: string;
    companyName: string;
    coverNote: string;
    expectedSalary: string;
    resumeName: string;
  }) => void;
}

export const ApplyModal: React.FC<ApplyModalProps> = ({
  job,
  candidate,
  onClose,
  onSubmitApplication
}) => {
  const [coverNote, setCoverNote] = useState(
    `Hi ${job.companyName} Hiring Team,\n\nI am excited to submit my application for the ${job.title} role. With ${candidate.experienceYears}+ years of experience in ${candidate.skills.slice(0, 3).join(', ')}, I am confident in my ability to deliver immediate value to your team.`
  );
  const [expectedSalary, setExpectedSalary] = useState(`$${(job.salaryMax - 10000).toLocaleString()} / yr`);
  const [selectedResume, setSelectedResume] = useState(candidate.resumeFileName);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      setTimeout(() => {
        onSubmitApplication({
          jobId: job.id,
          jobTitle: job.title,
          companyName: job.companyName,
          coverNote,
          expectedSalary,
          resumeName: selectedResume
        });
        onClose();
      }, 1500);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-5 text-left relative animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div>
            <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
              Job Application Form
            </span>
            <h2 className="text-lg font-black text-slate-900 dark:text-white leading-tight">
              Apply to {job.companyName}
            </h2>
            <p className="text-xs text-slate-500 font-semibold truncate">
              {job.title} • {job.location}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSubmitted ? (
          <div className="py-12 text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/80 dark:text-emerald-400 mx-auto flex items-center justify-center shadow-lg">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-black text-slate-900 dark:text-white">
              Application Submitted!
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Your profile, resume, and note have been dispatched directly to the {job.companyName} recruiting team.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Candidate Summary Box */}
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                  Applicant Profile
                </span>
                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Auto-Synced
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 text-white font-bold flex items-center justify-center text-xs shrink-0">
                  {candidate.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="text-xs font-black text-slate-900 dark:text-white">
                    {candidate.name}
                  </p>
                  <p className="text-[11px] text-slate-500 font-medium">
                    {candidate.title} • {candidate.email}
                  </p>
                </div>
              </div>
            </div>

            {/* Resume Selection */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400">
                Attached Resume / CV
              </label>
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200">
                  <FileText className="w-4 h-4 text-blue-500" />
                  <span className="truncate max-w-[240px]">{selectedResume}</span>
                </div>
                <label className="text-[10px] font-bold text-blue-600 dark:text-blue-400 cursor-pointer hover:underline flex items-center gap-1">
                  <Upload className="w-3 h-3" />
                  <span>Update</span>
                  <input
                    type="file"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        setSelectedResume(e.target.files[0].name);
                      }
                    }}
                  />
                </label>
              </div>
            </div>

            {/* Expected Salary Input */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400">
                Expected Compensation
              </label>
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <DollarSign className="w-4 h-4 text-emerald-500 shrink-0" />
                <input
                  type="text"
                  value={expectedSalary}
                  onChange={(e) => setExpectedSalary(e.target.value)}
                  className="w-full bg-transparent text-xs font-bold text-slate-900 dark:text-white focus:outline-none"
                  placeholder="e.g. $180,000 / yr"
                  required
                />
              </div>
            </div>

            {/* Cover Note */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400">
                Cover Note / Message to Recruiter
              </label>
              <textarea
                rows={4}
                value={coverNote}
                onChange={(e) => setCoverNote(e.target.value)}
                className="w-full p-3 rounded-xl text-xs font-medium bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 leading-relaxed"
                placeholder="Write a brief intro highlighting why you are a great fit..."
                required
              />
            </div>

            {/* Actions */}
            <div className="pt-2 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 shadow-md shadow-blue-600/30 transition-all"
              >
                {isSubmitting ? (
                  <span>Submitting Application...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Application</span>
                  </>
                )}
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
