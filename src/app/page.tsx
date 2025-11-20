"use client";

import { EEGGraph } from "@/components/dashboard/eeg-graph";
import { StateDisplay } from "@/components/dashboard/state-display";
import { InterventionDialog } from "@/components/dashboard/intervention-dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DrowsyDialog } from "@/components/dashboard/drowsy-dialog";
import { ConfusedDialog } from "@/components/dashboard/confused-dialog";
import { useEEG } from "@/context/eeg-context";

export default function Home() {
  const {
    eegData,
    currentState,
    isInterventionOpen,
    setInterventionOpen,
    isDrowsyOpen,
    setDrowsyOpen,
    isConfusedOpen,
    setConfusedOpen,
  } = useEEG();

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-3">
          <h1 className="text-3xl font-bold tracking-tight">
            Real-Time Neurofeedback
          </h1>
          <p className="text-muted-foreground">
            Your brainwave activity is being monitored and analyzed.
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
        </div>
      </div>
      <InterventionDialog
        open={isInterventionOpen}
        onOpenChange={setInterventionOpen}
        lastState={currentState}
      />
      <DrowsyDialog
        open={isDrowsyOpen}
        onOpenChange={setDrowsyOpen}
      />
      <ConfusedDialog
        open={isConfusedOpen}
        onOpenChange={setConfusedOpen}
      />
    </div>
  );
}
