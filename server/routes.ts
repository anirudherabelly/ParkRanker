import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";

const voteRequestSchema = z.object({
  winnerParkId: z.string(),
  loserParkId: z.string(),
});

// ELO calculation function
function calculateELO(winnerElo: number, loserElo: number, K: number = 32) {
  const expectedScoreWinner = 1 / (1 + Math.pow(10, (loserElo - winnerElo) / 400));
  const expectedScoreLoser = 1 / (1 + Math.pow(10, (winnerElo - loserElo) / 400));
  
  const newWinnerElo = Math.round(winnerElo + K * (1 - expectedScoreWinner));
  const newLoserElo = Math.round(loserElo + K * (0 - expectedScoreLoser));
  
  return { winnerElo: newWinnerElo, loserElo: newLoserElo };
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all parks with rankings
  app.get("/api/parks", async (req, res) => {
    try {
      const parks = await storage.getAllParks();
      const sortedParks = parks.sort((a, b) => b.elo - a.elo);
      res.json(sortedParks);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch parks" });
    }
  });

  // Get random matchup
  app.get("/api/matchup", async (req, res) => {
    try {
      const parks = await storage.getAllParks();
      const shuffled = parks.sort(() => 0.5 - Math.random());
      const matchup = shuffled.slice(0, 2);
      res.json(matchup);
    } catch (error) {
      res.status(500).json({ message: "Failed to generate matchup" });
    }
  });

  // Submit vote
  app.post("/api/vote", async (req, res) => {
    try {
      const { winnerParkId, loserParkId } = voteRequestSchema.parse(req.body);
      
      const winner = await storage.getParkById(winnerParkId);
      const loser = await storage.getParkById(loserParkId);
      
      if (!winner || !loser) {
        return res.status(404).json({ message: "Parks not found" });
      }

      // Calculate new ELO ratings
      const result = calculateELO(winner.elo, loser.elo);
      
      // Update parks with new ELO and change
      const winnerChange = result.winnerElo - winner.elo;
      const loserChange = result.loserElo - loser.elo;
      
      await storage.updateParkElo(winnerParkId, result.winnerElo, winnerChange);
      await storage.updateParkElo(loserParkId, result.loserElo, loserChange);
      
      // Record the vote
      await storage.createVote({ winnerParkId, loserParkId });
      
      res.json({ 
        success: true,
        winner: { ...winner, elo: result.winnerElo, change: winnerChange },
        loser: { ...loser, elo: result.loserElo, change: loserChange }
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid request data" });
      }
      res.status(500).json({ message: "Failed to process vote" });
    }
  });

  // Get statistics
  app.get("/api/stats", async (req, res) => {
    try {
      const parks = await storage.getAllParks();
      const totalVotes = await storage.getTotalVotes();
      const averageElo = Math.round(parks.reduce((sum, park) => sum + park.elo, 0) / parks.length);
      
      res.json({
        totalVotes,
        totalParks: parks.length,
        averageElo,
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch statistics" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
