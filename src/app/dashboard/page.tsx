"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-provider";
import { EEGSimulator } from "@/components/dashboard/eeg-simulator";
import { EEGGraph } from "@/components/dashboard/eeg-graph";
import { StateDisplay } from "@/components/dashboard/state-display";
import { InterventionDialog } from "@/components/dashboard/intervention-dialog";
import type { EEGDataPoint, UserState } from "@/lib/types";
import { Icons } from "@/components/icons";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const MAX_DATA_POINTS = 50;

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  const [eegData, setEegData] = useState<EEGDataPoint[]>([]);
  const [currentState, setCurrentState] = useState<UserState>("focused");
  const [isInterventionOpen, setInterventionOpen] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/");
    }
  }, [user, loading, router]);

  const handleData = useCallback((newDataPoint: EEGDataPoint) => {
    setEegData((prevData) =>
      [...prevData, newDataPoint].slice(-MAX_DATA_POINTS)
    );
  }, []);

  const handleStateChange = useCallback((newState: UserState) => {
    setCurrentState(newState);
    if (newState === "distracted") {
      setInterventionOpen(true);
    }
  }, []);

  if (loading || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Icons.spinner className="h-10 w-10 animate-spin" />
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-3">
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome, {user.displayName || "User"}
          </h1>
          <p className="text-muted-foreground">
            Your real-time neurofeedback dashboard is active.
          </p>
        </div>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Live EEG Simulation</CardTitle>
          </CardHeader>
          <CardContent>
            <EEGGraph data={eegData} />
          </CardContent>
        </Card>

        <div className="space-y-6">
          <StateDisplay state={currentState} />

          <Card>
            <CardHeader>
              <CardTitle>Simulator Controls</CardTitle>
            </CardHeader>
            <CardContent>
              <EEGSimulator
                onData={handleData}
                onStateChange={handleStateChange}
              />
            </CardContent>
          </Card>
        </div>
      </div>
      <InterventionDialog
        open={isInterventionOpen}
        onOpenChange={setInterventionOpen}
        user={user}
        lastState={currentState}
      />
    </div>
  );
}
