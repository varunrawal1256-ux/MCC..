export interface PerformanceHistory {
  match: number;
  runs: number;
  wickets: number;
  date: string;
}

export interface Player {
  id: string;
  name: string;
  avatar: string;
  matchesPlayed: number;
  runs: number;
  wickets: number;
  performanceHistory: PerformanceHistory[];
}
