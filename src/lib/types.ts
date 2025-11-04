export interface PerformanceHistory {
  match: number;
  runs: number;
  wickets: number;
  date: string;
}

export interface Player {
  id: string;
  avatar: string;
  team: string;
  matchesPlayed: number;
  runs: number;
  wickets: number;
  performanceHistory: PerformanceHistory[];
}
