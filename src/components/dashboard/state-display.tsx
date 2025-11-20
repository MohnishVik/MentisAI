"use client";

import { Icons } from "@/components/icons";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { UserState } from "@/lib/types";
import { cn } from "@/lib/utils";

interface StateDisplayProps {
  state: UserState;
}

const stateConfig = {
  focused: {
    icon: Icons.focused,
    label: "Focused",
    description: "High concentration. Optimal state for learning and productivity.",
    color: "bg-green-500/20 text-green-400 border-green-500/30",
    iconColor: "text-green-400",
  },
 distracted: {
    icon: Icons.distracted,
    label: "Distracted",
    description: "Attention is wandering. An intervention may occur to help you refocus.",
    color: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    iconColor: "text-yellow-400",
  },
  drowsy: {
    icon: Icons.drowsy,
    label: "Drowsy",
    description: "Losing energy. Consider a short break to recharge.",
    color: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    iconColor: "text-blue-400",
  },
  confused: {
    icon: Icons.confused,
    label: "Confused",
    description: "Signal is unclear. The system is recalibrating.",
    color: "bg-gray-500/20 text-gray-400 border-gray-500/30",
    iconColor: "text-gray-400",
  },
};

export function StateDisplay({ state }: StateDisplayProps) {
  const config = stateConfig[state];
  const Icon = config.icon;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Current Brain State</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center text-center space-y-4">
        <div className={cn("rounded-full p-4 bg-card", config.iconColor)}>
          <Icon className="h-16 w-16" />
        </div>
        <Badge variant="outline" className={cn("text-lg px-4 py-1", config.color)}>
            {config.label}
        </Badge>
        <p className="mt-2 text-sm text-muted-foreground px-4">
          {config.description}
        </p>
      </CardContent>
    </Card>
  );
}
