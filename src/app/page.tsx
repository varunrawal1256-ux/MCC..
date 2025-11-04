"use client";

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { PlusCircle, Shield, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { AddPlayerDialog } from '@/components/add-player-dialog';
import { playersData } from '@/lib/data';
import type { Player } from '@/lib/types';
import { calculatePerformanceScore } from '@/lib/utils';
import { DeletePlayerDialog } from '@/components/delete-player-dialog';

export default function Home() {
  const [players, setPlayers] = useState<Player[]>(playersData);
  const [isAddPlayerOpen, setAddPlayerOpen] = useState(false);
  const [isDeleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [playerToDelete, setPlayerToDelete] = useState<Player | null>(null);

  const rankedPlayers = useMemo(() => {
    return [...players]
      .map(p => ({ ...p, score: calculatePerformanceScore(p) }))
      .sort((a, b) => b.score - a.score);
  }, [players]);

  const handleAddPlayer = (newPlayer: Omit<Player, 'id' | 'avatar' | 'performanceHistory'>) => {
    const playerWithId: Player = {
      ...newPlayer,
      id: newPlayer.name.toLowerCase().replace(/\s/g, '-') || (players.length + 1).toString(),
      avatar: `https://picsum.photos/seed/player${players.length + 1}/200/200`,
      performanceHistory: [],
    };
    setPlayers(prev => [...prev, playerWithId]);
  };

  const openDeleteDialog = (player: Player) => {
    setPlayerToDelete(player);
    setDeleteDialogOpen(true);
  };

  const handleDeletePlayer = () => {
    if (playerToDelete) {
      setPlayers(prev => prev.filter(p => p.id !== playerToDelete.id));
      setPlayerToDelete(null);
      setDeleteDialogOpen(false);
    }
  };


  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg">
            <Shield className="h-6 w-6 text-primary" />
            Cricket Ranker
          </Link>
          <Button onClick={() => setAddPlayerOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Player
          </Button>
        </div>
      </header>

      <main className="container mx-auto p-4 md:p-6 lg:p-8">
        <Card>
          <CardHeader>
            <CardTitle>Player Rankings</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50px]">Rank</TableHead>
                  <TableHead>Player</TableHead>
                  <TableHead className="text-right">Runs</TableHead>
                  <TableHead className="text-right">Wickets</TableHead>
                  <TableHead className="text-right">Matches</TableHead>
                  <TableHead className="text-right">Score</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rankedPlayers.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="h-24 text-center">
                      No players found. Add a player to get started.
                    </TableCell>
                  </TableRow>
                ) : (
                  rankedPlayers.map((player, index) => (
                    <TableRow key={player.id}>
                      <TableCell className="font-medium">{index + 1}</TableCell>
                      <TableCell>
                        <Link href={`/players/${player.id}`} className="flex items-center gap-3 hover:underline">
                          <Avatar>
                            <AvatarImage src={player.avatar} alt={player.name} data-ai-hint="cricket player" />
                            <AvatarFallback>{player.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{player.name}</p>
                          </div>
                        </Link>
                      </TableCell>
                      <TableCell className="text-right">{player.runs}</TableCell>
                      <TableCell className="text-right">{player.wickets}</TableCell>
                      <TableCell className="text-right">{player.matchesPlayed}</TableCell>
                      <TableCell className="text-right">
                        <Badge variant={player.score > 250 ? "default" : "destructive"}>{player.score}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" onClick={() => openDeleteDialog(player)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>

      <AddPlayerDialog
        isOpen={isAddPlayerOpen}
        onOpenChange={setAddPlayerOpen}
        onAddPlayer={handleAddPlayer}
      />
      
      {playerToDelete && (
        <DeletePlayerDialog
          isOpen={isDeleteDialogOpen}
          onOpenChange={setDeleteDialogOpen}
          onConfirm={handleDeletePlayer}
          playerName={playerToDelete.name}
        />
      )}
    </div>
  );
}
