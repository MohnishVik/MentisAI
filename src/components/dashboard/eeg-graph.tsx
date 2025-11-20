"use client";

import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";
import type { EEGDataPoint } from "@/lib/types";

interface EEGGraphProps {
  data: EEGDataPoint[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border bg-background/80 backdrop-blur p-2 shadow-sm">
        <p className="text-sm text-muted-foreground">{`${new Date(label).toLocaleTimeString()}`}</p>
        {payload.map((pld: any) => (
           <p key={pld.dataKey} style={{ color: pld.color }} className="text-sm font-medium">
            {`${pld.name}: ${pld.value.toFixed(2)}`}
          </p>
        ))}
      </div>
    );
  }

  return null;
};

export function EEGGraph({ data }: EEGGraphProps) {
  return (
    <div className="h-[350px] w-full">
      <ResponsiveContainer>
        <LineChart
          data={data}
          margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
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
            label={{ value: 'µV²', angle: -90, position: 'insideLeft', offset: 10, style: { fill: 'hsl(var(--muted-foreground))' } }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{paddingTop: '20px'}}/>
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
