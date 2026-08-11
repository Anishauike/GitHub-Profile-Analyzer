import { Star, GitFork, FileText, Clock } from 'lucide-react';
import type { Repository } from '../types/github';

interface RepositoryCardProps {
  repo: Repository;
}

const languageColors: Record<string, string> = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  Java: '#b07219',
  CSS: '#563d7c',
  HTML: '#e34c26',
  Go: '#00ADD8',
  Rust: '#dea584',
  Ruby: '#701516',
  PHP: '#4F5D95',
};

export default function RepositoryCard({ repo }: RepositoryCardProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600 bg-emerald-50';
    if (score >= 60) return 'text-blue-600 bg-blue-50';
    if (score >= 40) return 'text-amber-600 bg-amber-50';
    return 'text-red-600 bg-red-50';
  };

  return (
    <div className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:border-gray-300 hover:shadow-md">
      {/* Repo name */}
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
          {repo.name}
        </h3>
        <div className={`flex-shrink-0 rounded-md px-2 py-1 text-xs font-medium ${getScoreColor(repo.qualityScore)}`}>
          {repo.qualityScore}
        </div>
      </div>

      {/* Description */}
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-gray-500">
        {repo.description}
      </p>

      {/* Language + stats */}
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-gray-500">
        <span className="flex items-center gap-1.5">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: languageColors[repo.primaryLanguage] || '#8b8b8b' }}
          />
          {repo.primaryLanguage}
        </span>
        <span className="flex items-center gap-1">
          <Star className="h-3.5 w-3.5" />
          {repo.stars}
        </span>
        <span className="flex items-center gap-1">
          <GitFork className="h-3.5 w-3.5" />
          {repo.forks}
        </span>
      </div>

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 text-xs text-gray-400">
        <span className="flex items-center gap-1">
          <FileText className="h-3.5 w-3.5" />
          {repo.hasReadme ? (
            <span className="text-emerald-600">README ✓</span>
          ) : (
            <span className="text-amber-500">No README</span>
          )}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" />
          Updated {repo.lastUpdated}
        </span>
      </div>
    </div>
  );
}
