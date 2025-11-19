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
    description: "You are in a state of high concentration. Keep it up!",
    color: "bg-green-500 hover:bg-green-500",
  },
 distracted: {
    icon: Icons.distracted,
    label: "Distracted",
    description: "Your attention seems to be wandering. An intervention may occur.",
    color: "bg-yellow-500 hover:bg-yellow-500",
  },
  drowsy: {
    icon: Icons.drowsy,
    label: "Drowsy",
    description: "You seem to be losing energy. Maybe take a short break?",
    color: "bg-blue-500 hover:bg-blue-500",
  },
  confused: {
    icon: Icons.confused,
    label: "Confused",
    description: "EEG signals are unclear. Recalibrating...",
    color: "bg-gray-500 hover:bg-gray-500",
  },
};

export function StateDisplay({ state }: StateDisplayProps) {
  const config = stateConfig[state];
  const Icon = config.icon;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Current State</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center text-center">
        <Icon className="h-16 w-16 mb-4 text-primary" />
        <Badge className={cn("text-lg px-4 py-1 text-primary-foreground", config.color)}>
            {config.label}
        </Badge>
        <p className="mt-2 text-sm text-muted-foreground">
          {config.description}
        </p>
      </CardContent>
    </Card>
  );
}
