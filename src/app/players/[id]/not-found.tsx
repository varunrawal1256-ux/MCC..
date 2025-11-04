import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Frown } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
      <Frown className="w-24 h-24 text-destructive mb-4" />
      <h2 className="text-3xl font-bold mb-2">Player Not Found</h2>
      <p className="text-muted-foreground mb-6">
        Sorry, we couldn't find the player you were looking for.
      </p>
      <Button asChild>
        <Link href="/">Return to Rankings</Link>
      </Button>
    </div>
  );
}
