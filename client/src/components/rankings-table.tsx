import { useState } from "react";
import { type Park } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { ChevronUp, ChevronDown, Minus } from "lucide-react";

interface RankingsTableProps {
  parks: Park[];
  isLoading: boolean;
}

export default function RankingsTable({ parks, isLoading }: RankingsTableProps) {
  const [showingAll, setShowingAll] = useState(false);
  
  const sortedParks = [...parks].sort((a, b) => b.elo - a.elo);
  const displayParks = showingAll ? sortedParks : sortedParks.slice(0, 10);

  const getChangeIcon = (change: number) => {
    if (change > 0) return <ChevronUp className="w-4 h-4 text-accent" />;
    if (change < 0) return <ChevronDown className="w-4 h-4 text-error" />;
    return <Minus className="w-4 h-4 text-secondary" />;
  };

  const getChangeColor = (change: number) => {
    if (change > 0) return "text-accent";
    if (change < 0) return "text-error";
    return "text-secondary";
  };

  if (isLoading) {
    return (
      <section className="bg-white rounded-lg shadow-sm border">
        <div className="p-6">
          <h2 className="text-xl font-semibold text-primary mb-4">rankings</h2>
          <div className="space-y-3">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="animate-pulse bg-gray-200 rounded h-12"></div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white rounded-lg shadow-sm border" data-testid="rankings-section">
      <div className="p-6">
        <h2 className="text-xl font-semibold text-primary mb-4" data-testid="rankings-title">
          rankings
        </h2>
        
        {/* Rankings Header */}
        <div className="grid grid-cols-4 gap-4 pb-2 border-b border-gray-200 text-sm font-medium text-secondary">
          <div>#</div>
          <div>Park</div>
          <div className="text-center">Score</div>
          <div className="text-center">Change</div>
        </div>

        {/* Rankings List */}
        <div className="space-y-0" data-testid="rankings-list">
          {displayParks.map((park, index) => (
            <div
              key={park.id}
              className="grid grid-cols-4 gap-4 py-3 border-b border-gray-100 hover:bg-gray-50 transition-colors"
              data-testid={`ranking-row-${index + 1}`}
            >
              <div className="flex items-center">
                <span className="text-lg font-medium text-primary">{index + 1}</span>
              </div>
              <div className="flex items-center">
                <img 
                  src={park.imageUrl} 
                  alt={park.name}
                  className="w-8 h-8 object-cover rounded mr-2"
                  loading="lazy"
                />
                <span className="text-lg mr-2">{park.emoji}</span>
                <span className="font-medium text-primary">{park.name}</span>
              </div>
              <div className="text-center">
                <span className="font-medium text-primary" data-testid={`park-elo-${park.id}`}>
                  {park.elo}
                </span>
              </div>
              <div className="text-center">
                <span className={`font-medium flex items-center justify-center ${getChangeColor(park.change)}`}>
                  {getChangeIcon(park.change)}
                  <span className="text-sm ml-1" data-testid={`park-change-${park.id}`}>
                    {Math.abs(park.change)}
                  </span>
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Show More Button */}
        <div className="text-center mt-4">
          <Button
            onClick={() => setShowingAll(!showingAll)}
            variant="link"
            className="text-accent hover:text-accent/80"
            data-testid="button-toggle-show-all"
          >
            {showingAll ? "Show top 10" : `Show all ${parks.length} parks`}
          </Button>
        </div>
      </div>
    </section>
  );
}
