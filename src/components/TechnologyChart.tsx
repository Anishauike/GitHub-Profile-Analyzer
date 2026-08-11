import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import type { LanguageBreakdown } from '../types/github';

interface TechnologyChartProps {
  languages: LanguageBreakdown[];
}

export default function TechnologyChart({ languages }: TechnologyChartProps) {
  const chartData = languages.map((lang) => ({
    name: lang.language,
    value: lang.percentage,
    color: lang.color,
  }));

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="text-base font-semibold text-gray-900">Technology Profile</h2>

      <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-center">
        {/* Donut chart */}
        <div className="mx-auto h-56 w-56 flex-shrink-0 lg:mx-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={85}
                paddingAngle={2}
                dataKey="value"
                strokeWidth={0}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '13px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                }}
                formatter={(value: any) => [`${value}%`, 'Usage']}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend list */}
        <div className="flex-1 space-y-3">
          {languages.map((lang) => (
            <div key={lang.language} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span
                  className="inline-block h-3 w-3 rounded-full"
                  style={{ backgroundColor: lang.color }}
                />
                <span className="text-sm font-medium text-gray-700">{lang.language}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm tabular-nums text-gray-500">
                  {lang.repoCount} {lang.repoCount === 1 ? 'repo' : 'repos'}
                </span>
                <span className="w-10 text-right text-sm font-medium tabular-nums text-gray-900">
                  {lang.percentage}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
