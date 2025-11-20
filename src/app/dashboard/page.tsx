
'use client';

import { Header } from '@/components/header';
import { ProtectedRoute } from '@/components/protected-route';
import { EEGProvider, useEEG } from '@/logic/eeg-context';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  BrainCircuit,
  Waves,
  Zap,
  Coffee,
  AlertCircle,
  HelpCircle,
} from 'lucide-react';
import { InterventionDialog } from '@/components/intervention-dialog';

function DashboardClient() {
  const { data, attention, state } = useEEG();

  const stateInfo = {
    focused: {
      icon: <Zap className="h-6 w-6 text-green-400" />,
      label: 'Focused',
      color: 'bg-green-500/20 text-green-300 border-green-500/30',
      description: 'You are in a state of high concentration.',
    },
    drowsy: {
      icon: <Coffee className="h-6 w-6 text-blue-400" />,
      label: 'Drowsy',
      color: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
      description: 'Your focus is waning. Time for a break?',
    },
    distracted: {
      icon: <AlertCircle className="h-6 w-6 text-yellow-400" />,
      label: 'Distracted',
      color: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
      description: 'Your attention has shifted. Regain your focus.',
    },
    confused: {
      icon: <HelpCircle className="h-6 w-6 text-purple-400" />,
      label: 'Confused',
      color: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
      description: 'The material may be challenging. Need a hint?',
    },
  }[state];

  return (
    <>
      <InterventionDialog />
      <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
        <div className="flex items-center justify-between space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">
            Learning Session
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Live Status</CardTitle>
              {stateInfo.icon}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stateInfo.label}</div>
              <p className="text-xs text-muted-foreground">
                {stateInfo.description}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Attention Score
              </CardTitle>
              <BrainCircuit className="h-6 w-6 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{attention.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">
                Based on real-time brain activity
              </p>
            </CardContent>
          </Card>
        </div>
        <div className="grid grid-cols-1 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Waves /> Live Brainwave Data
              </CardTitle>
              <CardDescription>
                Real-time simulation of EEG band power values.
              </CardDescription>
            </CardHeader>
            <CardContent className="h-[350px] w-full">
              <ChartContainer
                config={{
                  alpha: { label: 'Alpha', color: 'hsl(var(--primary))' },
                  beta: { label: 'Beta', color: 'hsl(var(--accent))' },
                  theta: { label: 'Theta', color: 'hsl(var(--secondary))' },
                }}
              >
                <AreaChart
                  data={data}
                  margin={{ left: -20, right: 20, top: 5, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="time"
                    tick={{
                      fill: 'hsl(var(--muted-foreground))',
                      fontSize: 12,
                    }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    tick={{
                      fill: 'hsl(var(--muted-foreground))',
                      fontSize: 12,
                    }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent indicator="line" />}
                  />
                  <Area
                    dataKey="alpha"
                    type="natural"
                    fill="var(--color-alpha)"
                    fillOpacity={0.4}
                    stroke="var(--color-alpha)"
                    stackId="a"
                  />
                  <Area
                    dataKey="beta"
                    type="natural"
                    fill="var(--color-beta)"
                    fillOpacity={0.4}
                    stroke="var(--color-beta)"
                    stackId="a"
                  />
                  <Area
                    dataKey="theta"
                    type="natural"
                    fill="var(--color-theta)"
                    fillOpacity={0.4}
                    stroke="var(--color-theta)"
                    stackId="a"
                  />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <EEGProvider>
        <div className="flex min-h-screen w-full flex-col">
          <Header />
          <DashboardClient />
        </div>
      </EEGProvider>
    </ProtectedRoute>
  );
}
