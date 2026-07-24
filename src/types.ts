export type JobType = 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
export type WorkMode = 'Remote' | 'Hybrid' | 'On-site';
export type ExperienceLevel = 'Entry Level' | 'Mid Level' | 'Senior' | 'Lead / Executive';

export interface Company {
  id: string;
  name: string;
  logoUrl?: string;
  logoBg: string;
  logoColor: string;
  industry: string;
  rating: number;
  reviewsCount: number;
  location: string;
  employeesCount: string;
  description: string;
  website: string;
  perks: string[];
}

export interface Job {
  id: string;
  title: string;
  companyId: string;
  companyName: string;
  companyLogoBg: string;
  companyLogoColor: string;
  location: string;
  workMode: WorkMode;
  type: JobType;
  experienceLevel: ExperienceLevel;
  salaryMin: number;
  salaryMax: number;
  category: string;
  postedDate: string; // e.g. "2 hours ago", "1 day ago"
  featured?: boolean;
  urgent?: boolean;
  description: string;
  responsibilities: string[];
  requirements: string[];
  skillsRequired: string[];
  benefits: string[];
  applicantsCount: number;
}

export interface JobFilterState {
  searchQuery: string;
  locationQuery: string;
  selectedCategories: string[];
  selectedJobTypes: JobType[];
  selectedWorkModes: WorkMode[];
  selectedExperienceLevels: ExperienceLevel[];
  minSalary: number;
  featuredOnly: boolean;
  sortBy: 'latest' | 'salary-high' | 'match-score';
}

export type ApplicationStatus = 'Applied' | 'Reviewing' | 'Interviewing' | 'Offer' | 'Archived';

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  companyName: string;
  appliedDate: string;
  status: ApplicationStatus;
  coverNote?: string;
  expectedSalary?: string;
  resumeName: string;
  notes?: string;
}

export interface CandidateProfile {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  skills: string[];
  experienceYears: number;
  preferredSalaryMin: number;
  resumeFileName: string;
  resumeLastUpdated: string;
  portfolioUrl: string;
}
