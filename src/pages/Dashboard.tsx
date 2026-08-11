import { useEffect, useState, useRef, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BookOpen, Star, Users, Code2, ArrowRight } from 'lucide-react';

import { analyzeProfile } from '../services/githubService';
import type { ProfileAnalysis, ApiError } from '../types/github';

import SearchBar from '../components/SearchBar';
import ProfileHeader from '../components/ProfileHeader';
import ScoreCard from '../components/ScoreCard';
import MetricCard from '../components/MetricCard';
import TechnologyChart from '../components/TechnologyChart';
import ActivityChart from '../components/ActivityChart';
import RepositoryCard from '../components/RepositoryCard';
import RepositoryTable from '../components/RepositoryTable';
import StrengthsCard from '../components/StrengthsCard';
import RecruiterSnapshot from '../components/RecruiterSnapshot';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';

export default function Dashboard() {
  const { username } = useParams<{ username: string }>();
  const navigate = useNavigate();

  const [data, setData] = useState<ProfileAnalysis | null>(null);
  const [error, setError] = useState<ApiError | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingStep, setLoadingStep] = useState(0);
  const [showAllRepos, setShowAllRepos] = useState(false);

  const stepInterval = useRef<ReturnType<typeof setInterval> | null>(null);

  const fetchData = useCallback(
    async (user: string) => {
      setLoading(true);
      setError(null);
      setData(null);
      setLoadingStep(0);
      setShowAllRepos(false);

      // Animate loading steps
      let step = 0;
      stepInterval.current = setInterval(() => {
        step += 1;
        setLoadingStep(step);
        if (step >= 4 && stepInterval.current) {
          clearInterval(stepInterval.current);
        }
      }, 500);

      const result = await analyzeProfile(user);

      if (stepInterval.current) clearInterval(stepInterval.current);
      setLoadingStep(4);

      if (result.error) {
        setError(result.error);
      } else if (result.data) {
        setData(result.data);
      }

      setLoading(false);
    },
    []
  );

  useEffect(() => {
    if (username) fetchData(username);
    return () => {
      if (stepInterval.current) clearInterval(stepInterval.current);
    };
  }, [username, fetchData]);

  const handleNewSearch = (newUsername: string) => {
    navigate(`/analyze/${encodeURIComponent(newUsername)}`);
  };

  const handleRetry = () => {
    if (username) fetchData(username);
  };

  // --- Loading ---
  if (loading) {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <LoadingState currentStep={loadingStep} />
      </div>
    );
  }

  // --- Error ---
  if (error) {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <ErrorState error={error} onRetry={handleRetry} />
      </div>
    );
  }

  if (!data) return null;

  const visibleRepos = showAllRepos ? data.repositories : data.repositories.slice(0, 4);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
      {/* Top search bar */}
      <div className="mb-8 max-w-lg">
        <SearchBar onSearch={handleNewSearch} />
      </div>

      {/* Profile header */}
      <ProfileHeader profile={data.profile} />

      {/* Score + Metrics row */}
      <div className="mt-6 grid gap-6 lg:grid-cols-[320px_1fr]">
        {/* Score card */}
        <ScoreCard score={data.score} />

        {/* Metrics grid */}
        <div className="grid grid-cols-2 gap-4 self-start">
          <MetricCard label="Repositories" value={data.metrics.totalRepos} icon={BookOpen} />
          <MetricCard label="Total Stars" value={data.metrics.totalStars} icon={Star} />
          <MetricCard label="Followers" value={data.metrics.totalFollowers} icon={Users} />
          <MetricCard label="Languages" value={data.metrics.totalLanguages} icon={Code2} />
        </div>
      </div>

      {/* Technology + Activity */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <TechnologyChart languages={data.languages} />
        <ActivityChart activity={data.activity} />
      </div>

      {/* Recruiter Snapshot */}
      <div className="mt-6">
        <RecruiterSnapshot snapshot={data.recruiterSnapshot} />
      </div>

      {/* Top Repositories */}
      <div className="mt-6">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-gray-900">Top Repositories</h2>
          {!showAllRepos && data.repositories.length > 4 && (
            <button
              type="button"
              onClick={() => setShowAllRepos(true)}
              className="flex items-center gap-1 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
            >
              View All Repositories
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {visibleRepos.map((repo) => (
            <RepositoryCard key={repo.name} repo={repo} />
          ))}
        </div>
      </div>

      {/* Strengths & Improvements */}
      <div className="mt-6">
        <StrengthsCard strengths={data.strengths} improvements={data.improvements} />
      </div>

      {/* Repository Table */}
      <div className="mt-6">
        <RepositoryTable repositories={data.repositories} />
      </div>
    </div>
  );
}
