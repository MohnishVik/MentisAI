'use client';

import { Icons } from '@/components/icons';
import { cn } from '@/lib/utils';
import { type LucideIcon } from 'lucide-react';

export type MentalState = 'focused' | 'distracted' | 'drowsy' | 'confused';

interface StateConfig {
  label: string;
  icon: LucideIcon;
  color: string;
  chartColor: string;
}

export const stateConfig: Record<MentalState, StateConfig> = {
  focused: {
    label: 'Focused',
    icon: Icons.focused,
    color: 'text-green-500',
    chartColor: 'hsl(var(--chart-1))',
  },
  distracted: {
    label: 'Distracted',
    icon: Icons.distracted,
    color: 'text-yellow-500',
    chartColor: 'hsl(var(--chart-3))',
  },
  drowsy: {
    label: 'Drowsy',
    icon: Icons.drowsy,
    color: 'text-blue-500',
    chartColor: 'hsl(var(--chart-2))',
  },
  confused: {
    label: 'Confused',
    icon: Icons.confused,
    color: 'text-purple-500',
    chartColor: 'hsl(var(--chart-4))',
  },
};

export function StateBadge({ state }: { state: MentalState }) {
  const config = stateConfig[state];

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className={cn('flex h-24 w-24 items-center justify-center rounded-full bg-muted', config.color)}>
        <config.icon className="h-12 w-12" />
      </div>
      <span className={cn('text-lg font-semibold', config.color)}>{config.label}</span>
    </div>
  );
}
