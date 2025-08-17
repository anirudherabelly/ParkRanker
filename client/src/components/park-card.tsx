import { type Park } from "@shared/schema";
import { Button } from "@/components/ui/button";

interface ParkCardProps {
  park: Park;
  onVote: () => void;
  disabled?: boolean;
  rank: number;
  "data-testid"?: string;
}

export default function ParkCard({ park, onVote, disabled = false, rank, "data-testid": testId }: ParkCardProps) {
  return (
    <Button
      onClick={onVote}
      disabled={disabled}
      variant="ghost"
      className="park-card bg-gray-50 rounded-lg p-4 border-2 border-transparent hover:border-accent transition-colors cursor-pointer h-auto"
      data-testid={testId}
    >
      <div className="text-left w-full">
        <div className="mb-3">
          <img 
            src={park.imageUrl} 
            alt={park.name}
            className="w-full h-32 object-cover rounded-lg mb-2"
            loading="lazy"
          />
          <div className="flex items-center">
            <span className="text-xl mr-2">{park.emoji}</span>
            <h3 className="font-semibold text-lg text-primary">{park.name}</h3>
          </div>
        </div>
        <p className="text-sm text-secondary mb-3 line-clamp-3">
          {park.description}
        </p>
        <div className="flex items-center space-x-2">
          <span className="bg-primary text-white px-2 py-1 rounded text-xs">
            {park.state}
          </span>
          <span className="bg-primary text-white px-2 py-1 rounded text-xs">
            rank #{rank}
          </span>
        </div>
      </div>
    </Button>
  );
}
