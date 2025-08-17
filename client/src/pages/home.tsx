import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { type Park } from "@shared/schema";
import ParkCard from "@/components/park-card";
import RankingsTable from "@/components/rankings-table";
import StatsSection from "@/components/stats-section";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";

export default function Home() {
  const { toast } = useToast();

  const { data: parks = [], isLoading: parksLoading } = useQuery<Park[]>({
    queryKey: ["/api/parks"],
  });

  const { data: matchup = [], isLoading: matchupLoading, refetch: refetchMatchup } = useQuery<Park[]>({
    queryKey: ["/api/matchup"],
  });

  const { data: stats, isLoading: statsLoading } = useQuery<{
    totalVotes: number;
    totalParks: number;
    averageElo: number;
  }>({
    queryKey: ["/api/stats"],
  });

  const voteMutation = useMutation({
    mutationFn: async ({ winnerParkId, loserParkId }: { winnerParkId: string; loserParkId: string }) => {
      const response = await apiRequest("POST", "/api/vote", { winnerParkId, loserParkId });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/parks"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      refetchMatchup();
      toast({
        title: "Vote recorded!",
        description: "ELO ratings have been updated.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to record vote. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleVote = (winnerId: string, loserId: string) => {
    voteMutation.mutate({ winnerParkId: winnerId, loserParkId: loserId });
  };

  const handleNewMatchup = () => {
    refetchMatchup();
  };

  const isLoading = parksLoading || matchupLoading || statsLoading;

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2" data-testid="app-title">
            nps rank
          </h1>
          <p className="text-xl text-secondary" data-testid="app-subtitle">
            which park would you rather visit?
          </p>
        </header>

        {/* Voting Section */}
        <section className="bg-white rounded-lg shadow-sm border p-6 mb-8">
          {isLoading || matchup.length < 2 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div className="animate-pulse bg-gray-200 rounded-lg h-32"></div>
              <div className="flex justify-center">
                <div className="bg-accent text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-lg">
                  VS
                </div>
              </div>
              <div className="animate-pulse bg-gray-200 rounded-lg h-32"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <ParkCard
                park={matchup[0]}
                onVote={() => handleVote(matchup[0].id, matchup[1].id)}
                disabled={voteMutation.isPending}
                rank={parks.findIndex(p => p.id === matchup[0].id) + 1}
                data-testid="park-card-left"
              />
              
              <div className="flex justify-center">
                <div className="bg-accent text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-lg">
                  VS
                </div>
              </div>
              
              <ParkCard
                park={matchup[1]}
                onVote={() => handleVote(matchup[1].id, matchup[0].id)}
                disabled={voteMutation.isPending}
                rank={parks.findIndex(p => p.id === matchup[1].id) + 1}
                data-testid="park-card-right"
              />
            </div>
          )}
          
          <div className="flex justify-center mt-6">
            <Button
              onClick={handleNewMatchup}
              disabled={voteMutation.isPending}
              variant="outline"
              size="sm"
              data-testid="button-new-matchup"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              New Matchup
            </Button>
          </div>
        </section>

        {/* Rankings Section */}
        <RankingsTable parks={parks} isLoading={parksLoading} />

        {/* Statistics Section */}
        <StatsSection stats={stats} isLoading={statsLoading} />
      </div>
    </div>
  );
}
