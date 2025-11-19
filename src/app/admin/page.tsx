'use client';

import { EEGSimulator } from '@/components/dashboard/eeg-simulator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminPage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="grid gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Controls</h1>
          <p className="text-muted-foreground">
            Manage the application settings and simulations.
          </p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Simulator Controls</CardTitle>
          </CardHeader>
          <CardContent>
            <EEGSimulator />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
