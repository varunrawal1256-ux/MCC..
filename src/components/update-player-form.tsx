"use client";

import { useEffect, useState, useCallback, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import type { Player } from '@/lib/types';
import { cn } from '@/lib/utils';
import { CheckCircle } from 'lucide-react';

const PLAYERS_STORAGE_KEY = 'cricket-players';

const formSchema = z.object({
  name: z.string().min(1, { message: "Player name is required." }),
  matchesPlayed: z.coerce.number().int().min(0),
  runs: z.coerce.number().int().min(0),
  wickets: z.coerce.number().int().min(0),
});

type UpdatePlayerFormValues = z.infer<typeof formSchema>;

interface UpdatePlayerFormProps {
  player: Player;
  onPlayerUpdate: (player: Player) => void;
}

export function UpdatePlayerForm({ player, onPlayerUpdate }: UpdatePlayerFormProps) {
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const debounceTimeout = useRef<NodeJS.Timeout | null>(null);

  const form = useForm<UpdatePlayerFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: player.name,
      matchesPlayed: player.matchesPlayed,
      runs: player.runs,
      wickets: player.wickets,
    },
  });
  
  // Watch for form value changes
  const watchedValues = form.watch();

  const handleAutoSave = useCallback((values: UpdatePlayerFormValues) => {
    setIsSaving(true);
    
    // Simulate API call delay
    setTimeout(() => {
      try {
        const storedPlayers = localStorage.getItem(PLAYERS_STORAGE_KEY);
        const players: Player[] = storedPlayers ? JSON.parse(storedPlayers) : [];
        
        const updatedPlayer = { ...player, ...values };

        const newPlayers = players.map(p => 
          p.id === player.id ? updatedPlayer : p
        );

        localStorage.setItem(PLAYERS_STORAGE_KEY, JSON.stringify(newPlayers));
        onPlayerUpdate(updatedPlayer);

        setIsSaving(false);
        setIsSaved(true);
        toast({
          title: 'Player Updated',
          description: `Player stats have been auto-saved.`,
        });
        setTimeout(() => setIsSaved(false), 2000);

      } catch (error) {
        console.error("Failed to auto-save player data", error);
        setIsSaving(false);
        toast({
          variant: "destructive",
          title: "Save Failed",
          description: "Could not save player data.",
        });
      }
    }, 1000); // 1-second delay for simulation
  }, [player, onPlayerUpdate, toast]);

  useEffect(() => {
    // This effect triggers the debounced auto-save
    const subscription = form.watch((values) => {
       if (form.formState.isDirty) {
        if (debounceTimeout.current) {
          clearTimeout(debounceTimeout.current);
        }
        setIsSaving(true);
        setIsSaved(false);
        debounceTimeout.current = setTimeout(() => {
          // Type assertion as 'values' can have undefined properties during initial render
          handleAutoSave(values as UpdatePlayerFormValues);
          form.reset(values, { keepValues: true, keepDirty: false });
        }, 1500); // 1.5-second debounce delay
      }
    });

    return () => {
      subscription.unsubscribe();
      if (debounceTimeout.current) {
        clearTimeout(debounceTimeout.current);
      }
    };
  }, [form, handleAutoSave]);
  
  return (
    <Form {...form}>
      <form className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Player Name</FormLabel>
              <FormControl>
                <Input placeholder="e.g. Virat Kohli" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FormField
            control={form.control}
            name="matchesPlayed"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Matches Played</FormLabel>
                <FormControl>
                  <Input type="number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="runs"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Total Runs</FormLabel>
                <FormControl>
                  <Input type="number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="wickets"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Total Wickets</FormLabel>
                <FormControl>
                  <Input type="number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="flex justify-end items-center h-10">
           <div
            className={cn(
              "flex items-center gap-2 text-muted-foreground transition-opacity",
              isSaving || isSaved ? "opacity-100" : "opacity-0"
            )}
          >
            {isSaved ? (
              <>
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Saved</span>
              </>
            ) : (
              <>
                {isSaving && (
                  <>
                    <svg
                      className="animate-spin h-4 w-4"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    <span>Saving...</span>
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </form>
    </Form>
  );
}
