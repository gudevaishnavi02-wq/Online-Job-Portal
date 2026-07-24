import { Job, CandidateProfile } from '../types';

export interface SkillMatchResult {
  score: number; // 0 to 100
  matchingSkills: string[];
  missingSkills: string[];
  recommendation: string;
}

export function calculateSkillMatch(job: Job, candidate: CandidateProfile): SkillMatchResult {
  if (!job.skillsRequired || job.skillsRequired.length === 0) {
    return {
      score: 85,
      matchingSkills: candidate.skills.slice(0, 3),
      missingSkills: [],
      recommendation: 'Good general alignment with your software engineering background.'
    };
  }

  const candidateSkillsNormalized = candidate.skills.map((s) => s.toLowerCase().trim());
  const matchingSkills: string[] = [];
  const missingSkills: string[] = [];

  job.skillsRequired.forEach((reqSkill) => {
    const isMatched = candidateSkillsNormalized.some(
      (cSkill) =>
        cSkill === reqSkill.toLowerCase().trim() ||
        cSkill.includes(reqSkill.toLowerCase().trim()) ||
        reqSkill.toLowerCase().trim().includes(cSkill)
    );

    if (isMatched) {
      matchingSkills.push(reqSkill);
    } else {
      missingSkills.push(reqSkill);
    }
  });

  const matchRatio = matchingSkills.length / job.skillsRequired.length;
  let score = Math.round(matchRatio * 100);

  // Experience level bonus / penalty
  if (candidate.experienceYears >= 5 && job.experienceLevel === 'Senior') {
    score = Math.min(100, score + 10);
  } else if (candidate.experienceYears < 3 && job.experienceLevel === 'Senior') {
    score = Math.max(20, score - 15);
  } else {
    score = Math.min(100, score + 5);
  }

  let recommendation = '';
  if (score >= 85) {
    recommendation = 'Excellent Match! Your skills strongly align with this position. High probability of recruiter response.';
  } else if (score >= 65) {
    recommendation = `Good Match. Highlight your experience in ${matchingSkills.slice(0, 2).join(', ')} when applying.`;
  } else {
    recommendation = `Moderate Match. Consider adding ${missingSkills.slice(0, 2).join(', ')} or related project experience to your profile.`;
  }

  return {
    score,
    matchingSkills,
    missingSkills,
    recommendation
  };
}
