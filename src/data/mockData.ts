import type { ProfileAnalysis } from '../types/github';

export const mockAnalysis: ProfileAnalysis = {
  profile: {
    username: 'alexdev',
    name: 'Alex Developer',
    avatarUrl: 'https://api.dicebear.com/9.x/notionists/svg?seed=alexdev&backgroundColor=e0e0e0',
    bio: 'Full-stack developer building web applications. Open source enthusiast. Building tools that matter.',
    profileUrl: 'https://github.com/alexdev',
    followers: 245,
    following: 89,
    publicRepos: 32,
    createdAt: '2019-03-15',
    location: 'San Francisco, CA',
    company: 'TechCorp',
    blog: 'https://alexdev.io',
  },

  score: {
    overall: 78,
    maxScore: 100,
    label: 'Strong Developer Profile',
    categories: [
      {
        name: 'Repository Quality',
        score: 82,
        maxScore: 100,
        description: 'Measures documentation, README quality, and project structure.',
      },
      {
        name: 'Consistency',
        score: 74,
        maxScore: 100,
        description: 'Evaluates regularity of contributions and activity patterns.',
      },
      {
        name: 'Technology Diversity',
        score: 81,
        maxScore: 100,
        description: 'Assesses breadth of languages and frameworks used.',
      },
      {
        name: 'Community Engagement',
        score: 65,
        maxScore: 100,
        description: 'Measures stars, forks, followers, and collaboration signals.',
      },
    ],
  },

  repositories: [
    {
      name: 'ai-interview-platform',
      description: 'AI-powered interview preparation platform with real-time feedback and adaptive questioning.',
      primaryLanguage: 'TypeScript',
      stars: 42,
      forks: 8,
      lastUpdated: '3 days ago',
      hasReadme: true,
      qualityScore: 86,
      url: 'https://github.com/alexdev/ai-interview-platform',
      isArchived: false,
      openIssues: 3,
      watchers: 12,
      topics: ['ai', 'interviews', 'react', 'typescript'],
    },
    {
      name: 'react-component-library',
      description: 'A collection of reusable React components with TypeScript support and comprehensive documentation.',
      primaryLanguage: 'TypeScript',
      stars: 38,
      forks: 12,
      lastUpdated: '1 week ago',
      hasReadme: true,
      qualityScore: 91,
      url: 'https://github.com/alexdev/react-component-library',
      isArchived: false,
      openIssues: 5,
      watchers: 15,
      topics: ['react', 'components', 'ui', 'typescript'],
    },
    {
      name: 'python-ml-toolkit',
      description: 'Machine learning utilities and data processing tools for Python projects.',
      primaryLanguage: 'Python',
      stars: 31,
      forks: 6,
      lastUpdated: '2 weeks ago',
      hasReadme: true,
      qualityScore: 79,
      url: 'https://github.com/alexdev/python-ml-toolkit',
      isArchived: false,
      openIssues: 2,
      watchers: 8,
      topics: ['python', 'machine-learning', 'data-science'],
    },
    {
      name: 'devops-dashboard',
      description: 'Real-time DevOps monitoring dashboard with customizable widgets and alerting.',
      primaryLanguage: 'JavaScript',
      stars: 28,
      forks: 4,
      lastUpdated: '3 weeks ago',
      hasReadme: true,
      qualityScore: 74,
      url: 'https://github.com/alexdev/devops-dashboard',
      isArchived: false,
      openIssues: 7,
      watchers: 6,
      topics: ['devops', 'monitoring', 'dashboard'],
    },
    {
      name: 'api-gateway-service',
      description: 'Lightweight API gateway with rate limiting, authentication, and request routing.',
      primaryLanguage: 'Java',
      stars: 24,
      forks: 3,
      lastUpdated: '1 month ago',
      hasReadme: true,
      qualityScore: 72,
      url: 'https://github.com/alexdev/api-gateway-service',
      isArchived: false,
      openIssues: 1,
      watchers: 5,
      topics: ['api', 'gateway', 'microservices', 'java'],
    },
    {
      name: 'css-animation-library',
      description: 'Lightweight CSS animation utilities for modern web applications.',
      primaryLanguage: 'CSS',
      stars: 21,
      forks: 2,
      lastUpdated: '2 months ago',
      hasReadme: false,
      qualityScore: 58,
      url: 'https://github.com/alexdev/css-animation-library',
      isArchived: false,
      openIssues: 0,
      watchers: 3,
      topics: ['css', 'animations', 'web'],
    },
  ],

  languages: [
    { language: 'JavaScript', percentage: 38, repoCount: 12, color: '#f1e05a' },
    { language: 'TypeScript', percentage: 24, repoCount: 8, color: '#3178c6' },
    { language: 'Python', percentage: 15, repoCount: 5, color: '#3572A5' },
    { language: 'Java', percentage: 12, repoCount: 4, color: '#b07219' },
    { language: 'CSS', percentage: 7, repoCount: 2, color: '#563d7c' },
    { language: 'Other', percentage: 4, repoCount: 1, color: '#8b8b8b' },
  ],

  activity: [
    { month: 'Mar', contributions: 12 },
    { month: 'Apr', contributions: 18 },
    { month: 'May', contributions: 15 },
    { month: 'Jun', contributions: 24 },
    { month: 'Jul', contributions: 21 },
    { month: 'Aug', contributions: 28 },
  ],

  strengths: [
    { text: 'Strong technology diversity across multiple languages' },
    { text: 'Consistent repository activity over the last 6 months' },
    { text: 'Several well-documented projects with comprehensive READMEs' },
    { text: 'Good open-source engagement with meaningful contributions' },
  ],

  improvements: [
    { text: 'Some repositories lack proper documentation' },
    { text: 'Several older repositories appear inactive' },
    { text: 'Community engagement could be improved with more collaboration' },
  ],

  recruiterSnapshot: {
    summary:
      'Alex is a full-stack oriented developer with strong experience in JavaScript, TypeScript and React. The profile shows consistent project activity and good technology diversity. Repository documentation is generally strong, although several older projects appear inactive.',
    technicalFocus: ['React', 'TypeScript', 'Node.js', 'Python'],
    profileStrength: 'Strong',
    score: 78,
  },

  metrics: {
    totalRepos: 32,
    totalStars: 184,
    totalFollowers: 245,
    totalLanguages: 7,
  },
};

// Map of usernames to analyses for mock lookup
const mockDatabase: Record<string, ProfileAnalysis> = {
  alexdev: mockAnalysis,
  octocat: mockAnalysis,
};

// Returns mock data for any username (simulates API)
export function getMockAnalysis(username: string): ProfileAnalysis | null {
  // For demo, return data for any non-empty username with the name adjusted
  if (!username.trim()) return null;

  const base = mockDatabase[username.toLowerCase()] || mockAnalysis;

  // Customize the username/name to match query
  if (!mockDatabase[username.toLowerCase()]) {
    return {
      ...base,
      profile: {
        ...base.profile,
        username: username.toLowerCase(),
        name: username.charAt(0).toUpperCase() + username.slice(1),
        avatarUrl: `https://api.dicebear.com/9.x/notionists/svg?seed=${username}&backgroundColor=e0e0e0`,
        profileUrl: `https://github.com/${username}`,
      },
    };
  }

  return base;
}
