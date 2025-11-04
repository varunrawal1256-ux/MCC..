"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import type { PerformanceHistory } from '@/lib/types';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import type { ChartConfig } from "@/components/ui/chart";

interface PerformanceHistoryChartProps {
  data: PerformanceHistory[];
}

const chartConfig = {
  runs: {
    label: "Runs",
    color: "hsl(var(--chart-1))",
  },
  wickets: {
    label: "Wickets",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

export function PerformanceHistoryChart({ data }: PerformanceHistoryChartProps) {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 20, right: 20, left: -10, bottom: 0 }}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="date"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          />
          <YAxis />
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent indicator="dot" />}
          />
          <Bar dataKey="runs" fill="var(--color-runs)" radius={4} />
          <Bar dataKey="wickets" fill="var(--color-wickets)" radius={4} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
