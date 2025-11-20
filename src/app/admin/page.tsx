
'use client';

import { Header } from "@/components/header";
import { ProtectedRoute } from "@/components/protected-route";
import { Button } from "@/components/ui/button";
import { useEEG } from "@/logic/eeg-context";

export default function AdminPage() {
  const { startSimulation, stopSimulation } = useEEG();

  return (
    <ProtectedRoute>
      <div className="flex min-h-screen w-full flex-col">
        <Header />
        <div className="container mx-auto p-4 md:p-8">
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-muted-foreground">
            Manage users and system settings.
          </p>
          <div className="mt-8">
            <h2 className="text-xl font-semibold">EEG Simulation Control</h2>
            <p className="text-muted-foreground mb-4">
              Use these controls to manage the global EEG simulation.
            </p>
            <div className="flex gap-4">
              <Button onClick={startSimulation}>Start Simulation</Button>
              <Button variant="destructive" onClick={stopSimulation}>
                Stop Simulation
              </Button>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
