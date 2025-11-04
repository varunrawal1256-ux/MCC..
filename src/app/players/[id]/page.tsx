
"use client"
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { playersData } from '@/lib/data';
import { calculatePerformanceScore } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Swords } from 'lucide-react';
import { CricketBallIcon, CricketBatIcon } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { PerformanceHistoryChart } from '@/components/performance-history-chart';
import { UpdatePlayerForm } from '@/components/update-player-form';
import { useState, useEffect } from 'react';
import { Player } from '@/lib/types';

export default function PlayerProfilePage({ params }: { params: { id: string } }) {
  const [player, setPlayer] = useState<Player | undefined>(undefined);

  useEffect(() => {
    // This is a workaround to simulate fetching data on the client
    // as we can't easily access the state from the parent `Home` component.
    const foundPlayer = playersData.find(p => p.id === params.id);
    if (foundPlayer) {
      setPlayer(foundPlayer);
    } else {
        if(typeof window !== 'undefined') {
            const playersFromStorage = localStorage.getItem('players');
            if(playersFromStorage) {
                const p = JSON.parse(playersFromStorage).find((p: Player) => p.id === params.id)
                setPlayer(p)
            } else {
                notFound();
            }
        }
    }
  }, [params.id]);


  if (!player) {
    return (
        <div className="flex justify-center items-center h-screen">
          <div>Loading...</div>
        </div>
    )
  }

  const score = calculatePerformanceScore(player);

  return (
    <div className="min-h-screen bg-background text-foreground">
       <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center px-4 md:px-6">
          <Button variant="ghost" asChild>
            <Link href="/" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Rankings
            </Link>
          </Button>
        </div>
      </header>

      <main className="container mx-auto p-4 md:p-6 lg:p-8">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1 flex flex-col gap-8">
            <Card>
              <CardContent className="pt-6 flex flex-col items-center text-center">
                <Image
                  src={player.avatar}
                  alt={player.name}
                  width={128}
                  height={128}
                  className="rounded-full border-4 border-primary mb-4"
                  data-ai-hint="cricket player"
                />
                <h1 className="text-3xl font-bold">{player.name}</h1>
                <div className="mt-4">
                  <span className="text-sm text-muted-foreground">Performance Score</span>
                  <Badge variant={score > 250 ? 'default' : 'destructive'} className="ml-2 text-lg">
                    {score}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Career Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <CricketBatIcon className="h-5 w-5" />
                    <span>Total Runs</span>
                  </div>
                  <span className="font-semibold">{player.runs.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <CricketBallIcon className="h-5 w-5" />
                    <span>Total Wickets</span>
                  </div>
                  <span className="font-semibold">{player.wickets.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Swords className="h-5 w-5" />
                    <span>Matches Played</span>
                  </div>
                  <span className="font-semibold">{player.matchesPlayed.toLocaleString()}</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Performance History (Last 5 Matches)</CardTitle>
              </CardHeader>
              <CardContent>
                <PerformanceHistoryChart data={player.performanceHistory} />
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Update Player Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <UpdatePlayerForm player={player} />
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
