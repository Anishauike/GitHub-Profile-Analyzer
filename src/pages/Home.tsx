import { useNavigate } from 'react-router-dom';
import { BarChart3, Code2, Award, UserCheck } from 'lucide-react';
import SearchBar from '../components/SearchBar';

const features = [
  {
    icon: BarChart3,
    title: 'Repository Analysis',
    description: 'Analyze project quality, documentation, activity and engagement.',
  },
  {
    icon: Code2,
    title: 'Technology Insights',
    description: 'Understand the languages and technologies a developer works with.',
  },
  {
    icon: Award,
    title: 'Developer Score',
    description: 'Get a transparent score based on measurable GitHub signals.',
  },
  {
    icon: UserCheck,
    title: 'Recruiter Snapshot',
    description: "Quickly understand a developer's strengths and areas for improvement.",
  },
];

export default function Home() {
  const navigate = useNavigate();

  const handleSearch = (username: string) => {
    navigate(`/analyze/${encodeURIComponent(username)}`);
  };

  return (
    <main className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="flex flex-1 flex-col items-center justify-center px-4 pb-16 pt-24 sm:px-6 lg:pt-32">
        <div className="mx-auto w-full max-w-2xl text-center">
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
            Analyze a GitHub Profile.{' '}
            <span className="text-gray-500">Understand the Developer.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-gray-500 sm:text-lg">
            Turn GitHub activity, repositories, technologies, and project quality into a clear
            developer profile.
          </p>

          <div className="mx-auto mt-8 max-w-xl">
            <SearchBar onSearch={handleSearch} size="large" />
          </div>

          <p className="mt-3 text-sm text-gray-400">
            Try a GitHub username to generate a developer analysis.
          </p>
        </div>
      </section>

      {/* Feature cards */}
      <section className="border-t border-gray-100 bg-gray-50/50 px-4 py-16 sm:px-6">
        <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-50">
                <feature.icon className="h-4.5 w-4.5 text-gray-600" />
              </div>
              <h3 className="mt-3 text-sm font-semibold text-gray-900">{feature.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-gray-500">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
