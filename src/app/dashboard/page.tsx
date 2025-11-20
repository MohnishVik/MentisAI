'use client';

import { useState, useEffect } from 'react';
import { Header } from '@/components/header';
import { ProtectedRoute } from '@/components/protected-route';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { EegDataChart, EegDataType, StateHistoryChart } from '@/components/session/eeg-data-chart';
import { StateBadge, MentalState } from '@/components/session/state-badge';
import { useEegSimulation } from '@/hooks/use-eeg-simulation';
import { InterventionQuiz } from '@/components/session/intervention-quiz';

export default function DashboardPage() {
  const [showIntervention, setShowIntervention] = useState(false);
  const { currentState, attentionScore, eegData, stateHistory } = useEegSimulation();

  useEffect(() => {
    if (currentState === 'distracted') {
      const timer = setTimeout(() => setShowIntervention(true), 1000);
      return () => clearTimeout(timer);
    } else {
      setShowIntervention(false);
    }
  }, [currentState]);

  const latestEegData: EegDataType = eegData.length > 0 ? eegData[eegData.length - 1] : { alpha: 0, beta: 0, theta: 0, time: '0' };

  return (
    <ProtectedRoute>
      <Header />
      <div className="container mx-auto grid grid-cols-1 gap-8 p-4 md:grid-cols-3 md:p-8">
        <div className="col-span-1 space-y-8 md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Real-Time Brainwave Activity</CardTitle>
              <CardDescription>Visualizing simulated EEG data streams.</CardDescription>
            </CardHeader>
            <CardContent>
              <EegDataChart data={eegData} />
            </CardContent>
          </Card>
          <Card>
             <CardHeader>
              <CardTitle>Cognitive State History</CardTitle>
              <CardDescription>A log of your mental states over the last minute.</CardDescription>
            </CardHeader>
            <CardContent>
               <StateHistoryChart data={stateHistory} />
            </CardContent>
          </Card>
        </div>

        <div className="col-span-1 space-y-8">
          <Card className="flex flex-col items-center justify-center p-6 text-center">
            <CardHeader>
              <CardTitle className="text-xl">Current Cognitive State</CardTitle>
            </CardHeader>
            <CardContent>
              <StateBadge state={currentState} />
              <p className="mt-4 text-sm text-muted-foreground">
                Attention Score: {Math.round(attentionScore * 100)}%
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Live Data</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
                <div className="flex justify-between"><span>Alpha Waves:</span> <span>{latestEegData.alpha.toFixed(2)} &mu;V</span></div>
                <div className="flex justify-between"><span>Beta Waves:</span> <span>{latestEegData.beta.toFixed(2)} &mu;V</span></div>
                <div className="flex justify-between"><span>Theta Waves:</span> <span>{latestEegData.theta.toFixed(2)} &mu;V</span></div>
            </CardContent>
          </Card>
          
          {showIntervention && (
            <Card>
              <CardHeader>
                <CardTitle>Quick Check-in</CardTitle>
                <CardDescription>Let's get you back on track.</CardDescription>
              </CardHeader>
              <CardContent>
                <InterventionQuiz onAnswer={() => setShowIntervention(false)} />
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
