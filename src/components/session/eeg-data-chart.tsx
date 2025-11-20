'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart, Bar } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from '@/components/ui/chart';
import { MentalState, stateConfig } from './state-badge';

export type EegDataType = {
  time: string;
  alpha: number;
  beta: number;
  theta: number;
};

export type StateHistoryType = {
    time: string;
    state: number;
};

const chartConfig = {
  alpha: {
    label: 'Alpha',
    color: 'hsl(var(--chart-1))',
  },
  beta: {
    label: 'Beta',
    color: 'hsl(var(--chart-2))',
  },
  theta: {
    label: 'Theta',
    color: 'hsl(var(--chart-3))',
  },
};

export function EegDataChart({ data }: { data: EegDataType[] }) {
  return (
     <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <LineChart accessibilityLayer data={data}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="time"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => `${value}s`}
        />
        <YAxis
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${value}`}
          domain={[0, 3]}
         />
        <Tooltip content={<ChartTooltipContent />} />
        <Legend content={<ChartLegend content={<ChartLegendContent />} />} />
        <Line type="monotone" dataKey="alpha" stroke="var(--color-alpha)" strokeWidth={2} dot={false} />
        <Line type="monotone" dataKey="beta" stroke="var(--color-beta)" strokeWidth={2} dot={false}/>
        <Line type="monotone" dataKey="theta" stroke="var(--color-theta)" strokeWidth={2} dot={false}/>
      </LineChart>
    </ChartContainer>
  );
}


const stateHistoryChartConfig = {
  state: {
    label: 'State',
  },
};


export function StateHistoryChart({ data }: { data: StateHistoryType[] }) {
    const stateOrder: MentalState[] = ['focused', 'distracted', 'drowsy', 'confused'];
    return (
    <ChartContainer config={stateHistoryChartConfig} className="h-[150px] w-full">
      <BarChart accessibilityLayer data={data} margin={{ top: 20, right: 20, left: -20, bottom: 0 }}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="time"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => `${value}s`}
        />
        <YAxis
          type="number"
          domain={[0, 3]}
          ticks={[0, 1, 2, 3]}
          tickFormatter={(value) => stateOrder[value]}
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip
          cursor={false}
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              const stateIndex = payload[0].value as number;
              const state = stateOrder[stateIndex];
               const config = stateConfig[state];
              return (
                <div className="rounded-lg border bg-background p-2 shadow-sm">
                  <div className="flex items-center gap-2">
                     <config.icon className={`h-4 w-4 text-${config.color}`} />
                    <span className={`font-bold text-${config.color}`}>
                      {config.label}
                    </span>
                  </div>
                </div>
              );
            }
            return null;
          }}
        />
        <Bar dataKey="state" radius={4}>
          {data.map((entry, index) => {
             const state = stateOrder[entry.state];
             const config = stateConfig[state];
            return <Bar key={`cell-${index}`} fill={config.chartColor} />;
          })}
        </Bar>
      </BarChart>
    </ChartContainer>
  );
}
