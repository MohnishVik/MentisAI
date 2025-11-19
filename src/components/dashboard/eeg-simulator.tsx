"use client";

import { Button } from "@/components/ui/button";
import { useEEG } from "@/context/eeg-context";
import type { UserState } from "@/lib/types";

export function EEGSimulator() {
  const { isRunning, setIsRunning, generationMode, setGenerationMode } = useEEG();
  
  return (
    <div className="space-y-4">
        <p className="text-sm text-muted-foreground">Force state for demo purposes:</p>
        <div className="grid grid-cols-2 gap-2">
            <Button variant={generationMode === 'focused' ? 'default' : 'outline'} size="sm" onClick={() => setGenerationMode('focused' as UserState)}>Force Focus</Button>
            <Button variant={generationMode === 'distracted' ? 'default' : 'outline'} size="sm" onClick={() => setGenerationMode('distracted' as UserState)}>Force Distraction</Button>
            <Button variant={generationMode === 'drowsy' ? 'default' : 'outline'} size="sm" onClick={() => setGenerationMode('drowsy' as UserState)}>Force Drowsy</Button>
            <Button variant={generationMode === 'confused' ? 'default' : 'outline'} size="sm" onClick={() => setGenerationMode('confused' as UserState)}>Force Confused</Button>
            <Button variant={generationMode === 'random' ? 'default' : 'outline'} size="sm" onClick={() => setGenerationMode('random')} className="col-span-2">Random (10s interval)</Button>
        </div>
         <Button variant="secondary" size="sm" onClick={() => setIsRunning(!isRunning)} className="w-full">
            {isRunning ? 'Pause Simulator' : 'Resume Simulator'}
        </Button>
    </div>
  );
}
