interface StatsData {
  totalVotes: number;
  totalParks: number;
  averageElo: number;
}

interface StatsSectionProps {
  stats?: StatsData;
  isLoading: boolean;
}

export default function StatsSection({ stats, isLoading }: StatsSectionProps) {
  if (isLoading) {
    return (
      <section className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="bg-white rounded-lg shadow-sm border p-4 text-center">
            <div className="animate-pulse bg-gray-200 rounded h-8 mb-2"></div>
            <div className="animate-pulse bg-gray-200 rounded h-4"></div>
          </div>
        ))}
      </section>
    );
  }

  return (
    <section className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4" data-testid="stats-section">
      <div className="bg-white rounded-lg shadow-sm border p-4 text-center">
        <div className="text-2xl font-bold text-primary" data-testid="stat-total-votes">
          {stats?.totalVotes || 0}
        </div>
        <div className="text-sm text-secondary">Total Votes</div>
      </div>
      <div className="bg-white rounded-lg shadow-sm border p-4 text-center">
        <div className="text-2xl font-bold text-primary" data-testid="stat-total-parks">
          {stats?.totalParks || 0}
        </div>
        <div className="text-sm text-secondary">National Parks</div>
      </div>
      <div className="bg-white rounded-lg shadow-sm border p-4 text-center">
        <div className="text-2xl font-bold text-primary" data-testid="stat-average-elo">
          {stats?.averageElo || 0}
        </div>
        <div className="text-sm text-secondary">Avg Rating</div>
      </div>
    </section>
  );
}
