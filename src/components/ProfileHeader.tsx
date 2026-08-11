import { ExternalLink, MapPin, Building2, Users, BookOpen } from 'lucide-react';
import type { GitHubProfile } from '../types/github';

interface ProfileHeaderProps {
  profile: GitHubProfile;
}

export default function ProfileHeader({ profile }: ProfileHeaderProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        {/* Avatar */}
        <img
          src={profile.avatarUrl}
          alt={`${profile.name}'s avatar`}
          className="h-20 w-20 flex-shrink-0 rounded-full border-2 border-gray-100 bg-gray-50 object-cover"
        />

        {/* Info */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h1 className="text-xl font-semibold text-gray-900">{profile.name}</h1>
              <p className="mt-0.5 text-sm text-gray-500">@{profile.username}</p>
            </div>
            <a
              href={profile.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3.5 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View GitHub
            </a>
          </div>

          {profile.bio && (
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-gray-600">{profile.bio}</p>
          )}

          {/* Meta row */}
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-500">
            {profile.location && (
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                {profile.location}
              </span>
            )}
            {profile.company && (
              <span className="flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5" />
                {profile.company}
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5" />
              {profile.followers} followers
            </span>
            <span className="flex items-center gap-1.5">
              <BookOpen className="h-3.5 w-3.5" />
              {profile.publicRepos} repositories
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
