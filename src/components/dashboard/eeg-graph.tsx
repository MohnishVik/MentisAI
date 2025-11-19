"use client";

import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import type { EEGDataPoint } from "@/lib/types";

interface EEGGraphProps {
  data: EEGDataPoint[];
}

export function EEGGraph({ data }: EEGGraphProps) {
  return (
    <div className="h-[350px] w-full">
      <ResponsiveContainer>
        <LineChart
          data={data}
          margin={{ top: 5, right: 10, left: -20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis
            dataKey="timestamp"
            tickFormatter={(time) => new Date(time).toLocaleTimeString()}
            stroke="hsl(var(--muted-foreground))"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            domain={[0, 10]}
            stroke="hsl(var(--muted-foreground))"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            contentStyle={{
              background: "hsl(var(--background))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "var(--radius)",
            }}
            labelStyle={{ color: "hsl(var(--foreground))" }}
          />
          <Line
            type="monotone"
            dataKey="alpha"
            stroke="hsl(var(--chart-1))"
            strokeWidth={2}
            dot={false}
            name="Alpha"
          />
          <Line
            type="monotone"
            dataKey="beta"
            stroke="hsl(var(--chart-2))"
            strokeWidth={2}
            dot={false}
            name="Beta"
          />
          <Line
            type="monotone"
            dataKey="theta"
            stroke="hsl(var(--chart-3))"
            strokeWidth={2}
            dot={false}
            name="Theta"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
