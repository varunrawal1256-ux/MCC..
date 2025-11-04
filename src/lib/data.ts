import type { Player } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getAvatarUrl = (id: string) => PlaceHolderImages.find(p => p.id === id)?.imageUrl || '';

export const playersData: Player[] = [
  {
    id: '1',
    avatar: getAvatarUrl('player1'),
    team: 'India',
    matchesPlayed: 250,
    runs: 12580,
    wickets: 4,
    performanceHistory: [
      { match: 1, runs: 102, wickets: 0, date: '2023-01-15' },
      { match: 2, runs: 55, wickets: 0, date: '2023-01-20' },
      { match: 3, runs: 89, wickets: 0, date: '2023-01-25' },
      { match: 4, runs: 12, wickets: 0, date: '2023-02-01' },
      { match: 5, runs: 150, wickets: 0, date: '2023-02-05' },
    ],
  },
  {
    id: '2',
    avatar: getAvatarUrl('player2'),
    team: 'Australia',
    matchesPlayed: 120,
    runs: 2500,
    wickets: 220,
    performanceHistory: [
      { match: 1, runs: 25, wickets: 3, date: '2023-01-15' },
      { match: 2, runs: 10, wickets: 5, date: '2023-01-20' },
      { match: 3, runs: 30, wickets: 2, date: '2023-01-25' },
      { match: 4, runs: 5, wickets: 4, date: '2023-02-01' },
      { match: 5, runs: 45, wickets: 1, date: '2023-02-05' },
    ],
  },
  {
    id: '3',
    avatar: getAvatarUrl('player3'),
    team: 'England',
    matchesPlayed: 180,
    runs: 7500,
    wickets: 190,
    performanceHistory: [
      { match: 1, runs: 88, wickets: 1, date: '2023-01-15' },
      { match: 2, runs: 42, wickets: 2, date: '2023-01-20' },
      { match: 3, runs: 101, wickets: 3, date: '2023-01-25' },
      { match: 4, runs: 19, wickets: 1, date: '2023-02-01' },
      { match: 5, runs: 67, wickets: 2, date: '2023-02-05' },
    ],
  },
  {
    id: '4',
    avatar: getAvatarUrl('player4'),
    team: 'Afghanistan',
    matchesPlayed: 150,
    runs: 1500,
    wickets: 280,
    performanceHistory: [
      { match: 1, runs: 12, wickets: 4, date: '2023-01-15' },
      { match: 2, runs: 30, wickets: 3, date: '2023-01-20' },
      { match: 3, runs: 8, wickets: 5, date: '2023-01-25' },
      { match: 4, runs: 22, wickets: 2, date: '2023-02-01' },
      { match: 5, runs: 15, wickets: 4, date: '2023-02-05' },
    ],
  },
    {
    id: '5',
    avatar: getAvatarUrl('player5'),
    team: 'New Zealand',
    matchesPlayed: 200,
    runs: 9500,
    wickets: 30,
    performanceHistory: [
      { match: 1, runs: 75, wickets: 0, date: '2023-01-15' },
      { match: 2, runs: 112, wickets: 0, date: '2023-01-20' },
      { match: 3, runs: 60, wickets: 0, date: '2023-01-25' },
      { match: 4, runs: 45, wickets: 1, date: '2023-02-01' },
      { match: 5, runs: 95, wickets: 0, date: '2023-02-05' },
    ],
  },
    {
    id: '6',
    avatar: getAvatarUrl('player6'),
    team: 'India',
    matchesPlayed: 130,
    runs: 500,
    wickets: 250,
    performanceHistory: [
      { match: 1, runs: 5, wickets: 4, date: '2023-01-15' },
      { match: 2, runs: 2, wickets: 3, date: '2023-01-20' },
      { match: 3, runs: 10, wickets: 5, date: '2023-01-25' },
      { match: 4, runs: 1, wickets: 2, date: '2023-02-01' },
      { match: 5, runs: 12, wickets: 4, date: '2023-02-05' },
    ],
  },
];
