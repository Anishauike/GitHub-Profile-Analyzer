import { useState, useMemo } from 'react';
import { Search, ArrowUpDown, Star, GitFork, Clock } from 'lucide-react';
import type { Repository } from '../types/github';

interface RepositoryTableProps {
  repositories: Repository[];
}

type SortKey = 'name' | 'stars' | 'forks' | 'qualityScore' | 'lastUpdated';
type SortDir = 'asc' | 'desc';

const languageColors: Record<string, string> = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  Java: '#b07219',
  CSS: '#563d7c',
};

export default function RepositoryTable({ repositories }: RepositoryTableProps) {
  const [search, setSearch] = useState('');
  const [languageFilter, setLanguageFilter] = useState('all');
  const [sortKey, setSortKey] = useState<SortKey>('qualityScore');
  const [sortDir, setSortDir] = useState<SortDir>('desc');

  // Extract unique languages for filter
  const uniqueLanguages = useMemo(
    () => Array.from(new Set(repositories.map((r) => r.primaryLanguage))).sort(),
    [repositories]
  );

  // Filter
  const filtered = useMemo(() => {
    return repositories.filter((repo) => {
      const matchesSearch =
        repo.name.toLowerCase().includes(search.toLowerCase()) ||
        repo.description.toLowerCase().includes(search.toLowerCase());
      const matchesLang =
        languageFilter === 'all' || repo.primaryLanguage === languageFilter;
      return matchesSearch && matchesLang;
    });
  }, [repositories, search, languageFilter]);

  // Sort
  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      let cmp = 0;
      switch (sortKey) {
        case 'name':
          cmp = a.name.localeCompare(b.name);
          break;
        case 'stars':
          cmp = a.stars - b.stars;
          break;
        case 'forks':
          cmp = a.forks - b.forks;
          break;
        case 'qualityScore':
          cmp = a.qualityScore - b.qualityScore;
          break;
        default:
          cmp = 0;
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [filtered, sortKey, sortDir]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const getScoreBadge = (score: number) => {
    if (score >= 80) return 'bg-emerald-50 text-emerald-700';
    if (score >= 60) return 'bg-blue-50 text-blue-700';
    if (score >= 40) return 'bg-amber-50 text-amber-700';
    return 'bg-red-50 text-red-700';
  };

  const SortButton = ({ label, sortField }: { label: string; sortField: SortKey }) => (
    <button
      type="button"
      onClick={() => toggleSort(sortField)}
      className="flex items-center gap-1 text-xs font-medium uppercase tracking-wider text-gray-500 hover:text-gray-900 transition-colors"
    >
      {label}
      <ArrowUpDown className={`h-3 w-3 ${sortKey === sortField ? 'text-gray-900' : ''}`} />
    </button>
  );

  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
      {/* Header */}
      <div className="border-b border-gray-200 p-5">
        <h2 className="text-base font-semibold text-gray-900">All Repositories</h2>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search repositories…"
              className="h-9 w-full rounded-lg border border-gray-200 bg-gray-50 pl-9 pr-3 text-sm outline-none transition-colors focus:border-gray-300 focus:bg-white"
              id="repo-search-input"
            />
          </div>

          {/* Language filter */}
          <select
            value={languageFilter}
            onChange={(e) => setLanguageFilter(e.target.value)}
            className="h-9 rounded-lg border border-gray-200 bg-gray-50 px-3 text-sm outline-none transition-colors focus:border-gray-300 focus:bg-white"
            id="language-filter-select"
          >
            <option value="all">All Languages</option>
            {uniqueLanguages.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Desktop table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/50">
              <th className="px-5 py-3 text-left">
                <SortButton label="Repository" sortField="name" />
              </th>
              <th className="px-5 py-3 text-left">
                <span className="text-xs font-medium uppercase tracking-wider text-gray-500">Language</span>
              </th>
              <th className="px-5 py-3 text-right">
                <SortButton label="Stars" sortField="stars" />
              </th>
              <th className="px-5 py-3 text-right">
                <SortButton label="Forks" sortField="forks" />
              </th>
              <th className="px-5 py-3 text-left">
                <span className="text-xs font-medium uppercase tracking-wider text-gray-500">Updated</span>
              </th>
              <th className="px-5 py-3 text-right">
                <SortButton label="Quality" sortField="qualityScore" />
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {sorted.map((repo) => (
              <tr key={repo.name} className="transition-colors hover:bg-gray-50">
                <td className="px-5 py-3.5">
                  <span className="font-medium text-gray-900">{repo.name}</span>
                </td>
                <td className="px-5 py-3.5">
                  <span className="flex items-center gap-1.5">
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: languageColors[repo.primaryLanguage] || '#8b8b8b' }}
                    />
                    {repo.primaryLanguage}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-right">
                  <span className="flex items-center justify-end gap-1">
                    <Star className="h-3.5 w-3.5 text-gray-400" />
                    {repo.stars}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-right">
                  <span className="flex items-center justify-end gap-1">
                    <GitFork className="h-3.5 w-3.5 text-gray-400" />
                    {repo.forks}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-gray-500">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {repo.lastUpdated}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-right">
                  <span
                    className={`inline-block rounded-md px-2 py-0.5 text-xs font-medium ${getScoreBadge(repo.qualityScore)}`}
                  >
                    {repo.qualityScore}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="divide-y divide-gray-100 md:hidden">
        {sorted.map((repo) => (
          <div key={repo.name} className="p-4">
            <div className="flex items-start justify-between">
              <span className="text-sm font-medium text-gray-900">{repo.name}</span>
              <span
                className={`rounded-md px-2 py-0.5 text-xs font-medium ${getScoreBadge(repo.qualityScore)}`}
              >
                {repo.qualityScore}
              </span>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <span
                  className="inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: languageColors[repo.primaryLanguage] || '#8b8b8b' }}
                />
                {repo.primaryLanguage}
              </span>
              <span className="flex items-center gap-1">
                <Star className="h-3 w-3" /> {repo.stars}
              </span>
              <span className="flex items-center gap-1">
                <GitFork className="h-3 w-3" /> {repo.forks}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" /> {repo.lastUpdated}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Empty state */}
      {sorted.length === 0 && (
        <div className="px-5 py-12 text-center">
          <p className="text-sm text-gray-500">No repositories match your search.</p>
        </div>
      )}
    </div>
  );
}
