import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { Player } from "./types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function calculatePerformanceScore(player: {runs: number, wickets: number, matchesPlayed: number}): number {
  if (player.matchesPlayed === 0) return 0;
  
  const battingAverage = player.runs / player.matchesPlayed;
  const bowlingImpact = player.wickets * 20; // Wickets are weighted higher
  
  return Math.round(battingAverage + bowlingImpact);
}
