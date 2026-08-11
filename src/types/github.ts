// --- Profile Types ---

export interface GitHubProfile {
  username: string;
  name: string;
  avatarUrl: string;
  bio: string;
  profileUrl: string;
  followers: number;
  following: number;
  publicRepos: number;
  createdAt: string;
  location?: string;
  company?: string;
  blog?: string;
}

// --- Repository Types ---

export interface Repository {
  name: string;
  description: string;
  primaryLanguage: string;
  stars: number;
  forks: number;
  lastUpdated: string;
  hasReadme: boolean;
  qualityScore: number;
  url: string;
  isArchived: boolean;
  openIssues: number;
  watchers: number;
  topics: string[];
}

// --- Score Types ---

export interface ScoreCategory {
  name: string;
  score: number;
  maxScore: number;
  description: string;
}

export interface DeveloperScore {
  overall: number;
  maxScore: number;
  label: string;
  categories: ScoreCategory[];
}

// --- Technology Types ---

export interface LanguageBreakdown {
  language: string;
  percentage: number;
  repoCount: number;
  color: string;
}

// --- Activity Types ---

export interface MonthlyActivity {
  month: string;
  contributions: number;
}

// --- Strengths & Improvements ---

export interface StrengthItem {
  text: string;
}

export interface ImprovementItem {
  text: string;
}

// --- Recruiter Snapshot ---

export interface RecruiterSnapshotData {
  summary: string;
  technicalFocus: string[];
  profileStrength: string;
  score: number;
}

// --- Complete Analysis Response ---

export interface ProfileAnalysis {
  profile: GitHubProfile;
  score: DeveloperScore;
  repositories: Repository[];
  languages: LanguageBreakdown[];
  activity: MonthlyActivity[];
  strengths: StrengthItem[];
  improvements: ImprovementItem[];
  recruiterSnapshot: RecruiterSnapshotData;
  metrics: {
    totalRepos: number;
    totalStars: number;
    totalFollowers: number;
    totalLanguages: number;
  };
}

// --- API Error Types ---

export interface ApiError {
  type: 'not_found' | 'rate_limit' | 'server_error' | 'empty_profile';
  message: string;
  details?: string;
}
