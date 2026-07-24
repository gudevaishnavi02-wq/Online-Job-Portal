import React, { useState, useMemo } from 'react';
import { 
  Job, 
  Company, 
  JobFilterState, 
  JobApplication, 
  CandidateProfile 
} from './types';
import { 
  MOCK_JOBS, 
  MOCK_COMPANIES, 
  INITIAL_CANDIDATE_PROFILE, 
  INITIAL_APPLICATIONS 
} from './data/mockData';
import { calculateSkillMatch } from './utils/skillMatcher';

import { Navbar } from './components/Navbar';
import { HeroSearch } from './components/HeroSearch';
import { FilterSidebar } from './components/FilterSidebar';
import { JobCard } from './components/JobCard';
import { JobDetails } from './components/JobDetails';
import { ApplyModal } from './components/ApplyModal';
import { PostJobModal } from './components/PostJobModal';
import { ApplicationsTracker } from './components/ApplicationsTracker';
import { CompaniesDirectory } from './components/CompaniesDirectory';
import { UserProfileModal } from './components/UserProfileModal';

import { Briefcase, SlidersHorizontal, ArrowLeft, Bookmark, Sparkles, Plus } from 'lucide-react';

const INITIAL_FILTERS: JobFilterState = {
  searchQuery: '',
  locationQuery: '',
  selectedCategories: [],
  selectedJobTypes: [],
  selectedWorkModes: [],
  selectedExperienceLevels: [],
  minSalary: 0,
  featuredOnly: false,
  sortBy: 'latest'
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'jobs' | 'companies' | 'saved' | 'applications'>('jobs');
  
  // App Data State
  const [jobs, setJobs] = useState<Job[]>(MOCK_JOBS);
  const [companies] = useState<Company[]>(MOCK_COMPANIES);
  const [candidate, setCandidate] = useState<CandidateProfile>(INITIAL_CANDIDATE_PROFILE);
  const [applications, setApplications] = useState<JobApplication[]>(INITIAL_APPLICATIONS);
  const [savedJobIds, setSavedJobIds] = useState<string[]>(['job-1', 'job-2']);

  // Search & Filter State
  const [filters, setFilters] = useState<JobFilterState>(INITIAL_FILTERS);
  
  // Selected Job for Split View
  const [selectedJobId, setSelectedJobId] = useState<string | null>(jobs[0]?.id || null);
  const [mobileDetailView, setMobileDetailView] = useState<boolean>(false);

  // Modals state
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isPostJobModalOpen, setIsPostJobModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Handlers
  const handleToggleSaveJob = (jobId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSavedJobIds((prev) =>
      prev.includes(jobId) ? prev.filter((id) => id !== jobId) : [...prev, jobId]
    );
  };

  const handleQuickApply = (job: Job, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSelectedJobId(job.id);
    setIsApplyModalOpen(true);
  };

  const handleNewJobCreated = (newJob: Job) => {
    setJobs((prev) => [newJob, ...prev]);
    setSelectedJobId(newJob.id);
    setActiveTab('jobs');
  };

  const handleApplicationSubmitted = (appData: {
    jobId: string;
    jobTitle: string;
    companyName: string;
    coverNote: string;
    expectedSalary: string;
    resumeName: string;
  }) => {
    const newApp: JobApplication = {
      id: `app-${Date.now()}`,
      jobId: appData.jobId,
      jobTitle: appData.jobTitle,
      companyName: appData.companyName,
      appliedDate: 'Just now',
      status: 'Applied',
      coverNote: appData.coverNote,
      expectedSalary: appData.expectedSalary,
      resumeName: appData.resumeName,
      notes: 'Application received by company portal'
    };

    setApplications((prev) => [newApp, ...prev]);

    // Increment applicants count in job item
    setJobs((prev) =>
      prev.map((j) => (j.id === appData.jobId ? { ...j, applicantsCount: j.applicantsCount + 1 } : j))
    );
  };

  // Filter Computation
  const filteredJobs = useMemo(() => {
    let source = jobs;

    if (activeTab === 'saved') {
      source = source.filter((j) => savedJobIds.includes(j.id));
    }

    return source
      .filter((job) => {
        // Keyword Search
        if (filters.searchQuery.trim()) {
          const q = filters.searchQuery.toLowerCase();
          const matchesTitle = job.title.toLowerCase().includes(q);
          const matchesCompany = job.companyName.toLowerCase().includes(q);
          const matchesCategory = job.category.toLowerCase().includes(q);
          const matchesSkills = job.skillsRequired.some((s) => s.toLowerCase().includes(q));
          if (!matchesTitle && !matchesCompany && !matchesCategory && !matchesSkills) return false;
        }

        // Location Search
        if (filters.locationQuery.trim()) {
          const loc = filters.locationQuery.toLowerCase();
          const matchesLocation = job.location.toLowerCase().includes(loc);
          const matchesMode = job.workMode.toLowerCase().includes(loc);
          if (!matchesLocation && !matchesMode) return false;
        }

        // Categories
        if (filters.selectedCategories.length > 0) {
          if (!filters.selectedCategories.includes(job.category)) return false;
        }

        // Work Modes
        if (filters.selectedWorkModes.length > 0) {
          if (!filters.selectedWorkModes.includes(job.workMode)) return false;
        }

        // Job Types
        if (filters.selectedJobTypes.length > 0) {
          if (!filters.selectedJobTypes.includes(job.type)) return false;
        }

        // Experience Levels
        if (filters.selectedExperienceLevels.length > 0) {
          if (!filters.selectedExperienceLevels.includes(job.experienceLevel)) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (filters.sortBy === 'match-score') {
          const matchA = calculateSkillMatch(a, candidate).score;
          const matchB = calculateSkillMatch(b, candidate).score;
          return matchB - matchA;
        }
        return 0; // default latest order
      });
  }, [jobs, savedJobIds, filters, candidate, activeTab]);

  const selectedJob = useMemo(() => {
    return jobs.find((j) => j.id === selectedJobId) || filteredJobs[0] || null;
  }, [jobs, selectedJobId, filteredJobs]);

  const selectedCompany = useMemo(() => {
    if (!selectedJob) return undefined;
    return companies.find(
      (c) => c.name.toLowerCase() === selectedJob.companyName.toLowerCase()
    );
  }, [selectedJob, companies]);

  const categories = useMemo(() => {
    return Array.from(new Set(jobs.map((j) => j.category)));
  }, [jobs]);

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors">
      
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setMobileDetailView(false);
        }}
        savedCount={savedJobIds.length}
        applicationsCount={applications.length}
        candidate={candidate}
        onOpenPostJob={() => setIsPostJobModalOpen(true)}
        onOpenProfile={() => setIsProfileModalOpen(true)}
        searchQuery={filters.searchQuery}
        setSearchQuery={(q) => setFilters((prev) => ({ ...prev, searchQuery: q }))}
      />

      {/* Main Content Body */}
      <main className="flex-1 pb-16">
        
        {/* Find Jobs or Saved Jobs Tabs */}
        {(activeTab === 'jobs' || activeTab === 'saved') && (
          <div className="space-y-6">
            
            {/* Hero Search Section */}
            <HeroSearch
              searchQuery={filters.searchQuery}
              setSearchQuery={(q) => setFilters((prev) => ({ ...prev, searchQuery: q }))}
              locationQuery={filters.locationQuery}
              setLocationQuery={(l) => setFilters((prev) => ({ ...prev, locationQuery: l }))}
              selectedCategories={filters.selectedCategories}
              toggleCategory={(cat) => {
                setFilters((prev) => {
                  const exists = prev.selectedCategories.includes(cat);
                  return {
                    ...prev,
                    selectedCategories: exists
                      ? prev.selectedCategories.filter((c) => c !== cat)
                      : [...prev.selectedCategories, cat]
                  };
                });
              }}
              totalJobsCount={jobs.length}
              filteredJobsCount={filteredJobs.length}
              onToggleMobileFilters={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
            />

            {/* Split View Container */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
              
              {/* Tab Title Banner if Saved View */}
              {activeTab === 'saved' && (
                <div className="mb-6 p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 flex items-center gap-3">
                  <Bookmark className="w-5 h-5 fill-current text-amber-600" />
                  <div>
                    <h2 className="text-sm font-extrabold uppercase tracking-wider">
                      Saved Bookmarked Opportunities ({savedJobIds.length})
                    </h2>
                    <p className="text-xs text-amber-700 dark:text-amber-300">
                      Positions you have bookmarked for quick review or later application.
                    </p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Left Column: Filter Sidebar (Desktop) */}
                <div className={`lg:col-span-3 ${isMobileFilterOpen ? 'block' : 'hidden lg:block'}`}>
                  <FilterSidebar
                    filters={filters}
                    setFilters={setFilters}
                    onResetFilters={() => setFilters(INITIAL_FILTERS)}
                    categories={categories}
                    totalResultsCount={filteredJobs.length}
                  />
                </div>

                {/* Center Column: Job Listings List */}
                <div className={`lg:col-span-4 space-y-3 ${mobileDetailView ? 'hidden lg:block' : 'block'}`}>
                  
                  {/* Results Count Banner */}
                  <div className="flex items-center justify-between px-1 pb-1">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Showing {filteredJobs.length} Jobs
                    </span>
                    <button
                      onClick={() => setIsPostJobModalOpen(true)}
                      className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" /> Post Job
                    </button>
                  </div>

                  {filteredJobs.length === 0 ? (
                    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 text-center space-y-3">
                      <Briefcase className="w-8 h-8 text-slate-400 mx-auto" />
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        No jobs matched your filter criteria
                      </h3>
                      <button
                        onClick={() => setFilters(INITIAL_FILTERS)}
                        className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs uppercase tracking-wider"
                      >
                        Reset All Filters
                      </button>
                    </div>
                  ) : (
                    filteredJobs.map((job) => {
                      const isSaved = savedJobIds.includes(job.id);
                      const hasApplied = applications.some((a) => a.jobId === job.id);
                      const isSelected = selectedJob?.id === job.id;

                      return (
                        <JobCard
                          key={job.id}
                          job={job}
                          isSelected={isSelected}
                          isSaved={isSaved}
                          hasApplied={hasApplied}
                          candidate={candidate}
                          onSelect={(j) => {
                            setSelectedJobId(j.id);
                            setMobileDetailView(true);
                          }}
                          onToggleSave={handleToggleSaveJob}
                          onQuickApply={handleQuickApply}
                        />
                      );
                    })
                  )}

                </div>

                {/* Right Column: Job Details View Panel */}
                <div className={`lg:col-span-5 ${mobileDetailView ? 'block' : 'hidden lg:block'} sticky top-20`}>
                  
                  {/* Mobile Back Button */}
                  {mobileDetailView && (
                    <button
                      onClick={() => setMobileDetailView(false)}
                      className="lg:hidden mb-3 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back to All Jobs</span>
                    </button>
                  )}

                  {selectedJob ? (
                    <JobDetails
                      job={selectedJob}
                      company={selectedCompany}
                      candidate={candidate}
                      isSaved={savedJobIds.includes(selectedJob.id)}
                      hasApplied={applications.some((a) => a.jobId === selectedJob.id)}
                      onToggleSave={(jobId) => handleToggleSaveJob(jobId)}
                      onOpenApplyModal={() => setIsApplyModalOpen(true)}
                    />
                  ) : (
                    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center space-y-2">
                      <Briefcase className="w-8 h-8 text-slate-300 mx-auto" />
                      <p className="text-xs font-bold text-slate-500">
                        Select a position from the left to view full details.
                      </p>
                    </div>
                  )}

                </div>

              </div>

            </div>

          </div>
        )}

        {/* Companies Directory Tab */}
        {activeTab === 'companies' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
            <CompaniesDirectory
              companies={companies}
              jobs={jobs}
              onSelectCompanyJobs={(companyName) => {
                setFilters((prev) => ({ ...prev, searchQuery: companyName }));
                setActiveTab('jobs');
              }}
            />
          </div>
        )}

        {/* Applications Tracker Tab */}
        {activeTab === 'applications' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
            <ApplicationsTracker
              applications={applications}
              onBrowseJobs={() => setActiveTab('jobs')}
            />
          </div>
        )}

      </main>

      {/* Modals */}
      {isApplyModalOpen && selectedJob && (
        <ApplyModal
          job={selectedJob}
          candidate={candidate}
          onClose={() => setIsApplyModalOpen(false)}
          onSubmitApplication={handleApplicationSubmitted}
        />
      )}

      {isPostJobModalOpen && (
        <PostJobModal
          onClose={() => setIsPostJobModalOpen(false)}
          onPostJob={handleNewJobCreated}
        />
      )}

      {isProfileModalOpen && (
        <UserProfileModal
          profile={candidate}
          onClose={() => setIsProfileModalOpen(false)}
          onSaveProfile={(updated) => setCandidate(updated)}
        />
      )}

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-6 text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-slate-900 dark:text-white">TalentPulse</span>
            <span>• Next-Gen Online Job Portal & Skill Matcher</span>
          </div>
          <div className="flex items-center gap-4 font-semibold text-[11px]">
            <span>Privacy Policy</span>
            <span>Employer Portal</span>
            <span>Careers</span>
            <span>Help Center</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
