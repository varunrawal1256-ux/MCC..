"use client";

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
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import type { Player } from '@/lib/types';

const formSchema = z.object({
  matchesPlayed: z.coerce.number().int().min(0),
  runs: z.coerce.number().int().min(0),
  wickets: z.coerce.number().int().min(0),
});

type UpdatePlayerFormValues = z.infer<typeof formSchema>;

interface UpdatePlayerFormProps {
  player: Player;
}

export function UpdatePlayerForm({ player }: UpdatePlayerFormProps) {
  const { toast } = useToast();
  const form = useForm<UpdatePlayerFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      matchesPlayed: player.matchesPlayed,
      runs: player.runs,
      wickets: player.wickets,
    },
  });

  const onSubmit = (values: UpdatePlayerFormValues) => {
    console.log('Updated player data:', { ...player, ...values });
    toast({
      title: 'Player Updated',
      description: `Player ${player.id}'s stats have been updated. (Note: Data is not persisted in this demo).`,
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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
        <div className="flex justify-end">
          <Button type="submit">Update Stats</Button>
        </div>
      </form>
    </Form>
  );
}
