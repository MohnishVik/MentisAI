"use client";

import { useEffect, useRef, useState } from "react";
import type { EEGDataPoint, UserState } from "@/lib/types";
import { Button } from "@/components/ui/button";

interface EEGSimulatorProps {
  onData: (dataPoint: EEGDataPoint) => void;
  onStateChange: (state: UserState) => void;
}

// Simple rule-based classifier
function classifyState(data: EEGDataPoint[]): UserState {
  if (data.length < 4) return "confused";
  const recentData = data.slice(-4);
  const avg = recentData.reduce(
    (acc, val) => {
      acc.alpha += val.alpha;
      acc.beta += val.beta;
      acc.theta += val.theta;
      acc.attention += val.attention;
      return acc;
    },
    { alpha: 0, beta: 0, theta: 0, attention: 0 }
  );

  avg.alpha /= recentData.length;
  avg.beta /= recentData.length;
  avg.theta /= recentData.length;
  avg.attention /= recentData.length;

  if (avg.attention < 30 && avg.theta > 7) return "drowsy";
  if (avg.attention < 50 && avg.beta > 7) return "distracted";
  if (avg.attention > 80 && avg.alpha > 6) return "focused";
  
  return "confused";
}

// Function to generate a more "focused" data pattern
const generateFocusedData = () => ({
  alpha: 6 + Math.random() * 4,    // high alpha
  beta: 2 + Math.random() * 4,     // low-mid beta
  theta: 1 + Math.random() * 3,    // low theta
  attention: 80 + Math.random() * 20, // high attention
});

// Function to generate a more "distracted" data pattern
const generateDistractedData = () => ({
  alpha: 2 + Math.random() * 3,   // low alpha
  beta: 7 + Math.random() * 3,    // high beta
  theta: 3 + Math.random() * 4,   // mid theta
  attention: 20 + Math.random() * 30, // low attention
});


export function EEGSimulator({ onData, onStateChange }: EEGSimulatorProps) {
  const dataHistoryRef = useRef<EEGDataPoint[]>([]);
  const [isRunning, setIsRunning] = useState(true);
  const [generationMode, setGenerationMode] = useState<'random' | 'focused' | 'distracted'>('random');

  useEffect(() => {
    if (!isRunning) return;

    const dataInterval = setInterval(() => {
      let newDataPoint: Omit<EEGDataPoint, 'timestamp'>;

      switch(generationMode) {
        case 'focused':
          newDataPoint = generateFocusedData();
          break;
        case 'distracted':
          newDataPoint = generateDistractedData();
          break;
        default: // random
          newDataPoint = {
            alpha: Math.random() * 10,
            beta: Math.random() * 10,
            theta: Math.random() * 10,
            attention: Math.random() * 100,
          };
          break;
      }
      
      const timedDataPoint = { ...newDataPoint, timestamp: Date.now() };
      dataHistoryRef.current = [...dataHistoryRef.current, timedDataPoint].slice(-50);
      onData(timedDataPoint);
    }, 250);

    const classificationInterval = setInterval(() => {
      const state = classifyState(dataHistoryRef.current);
      onStateChange(state);
    }, 1000);

    return () => {
      clearInterval(dataInterval);
      clearInterval(classificationInterval);
    };
  }, [onData, onStateChange, isRunning, generationMode]);
  
  return (
    <div className="space-y-4">
        <p className="text-sm text-muted-foreground">Force state for demo purposes:</p>
        <div className="grid grid-cols-2 gap-2">
            <Button variant={generationMode === 'focused' ? 'default' : 'outline'} size="sm" onClick={() => setGenerationMode('focused')}>Force Focus</Button>
            <Button variant={generationMode === 'distracted' ? 'default' : 'outline'} size="sm" onClick={() => setGenerationMode('distracted')}>Force Distraction</Button>
            <Button variant={generationMode === 'random' ? 'default' : 'outline'} size="sm" onClick={() => setGenerationMode('random')} className="col-span-2">Random</Button>
        </div>
         <Button variant="secondary" size="sm" onClick={() => setIsRunning(!isRunning)} className="w-full">
            {isRunning ? 'Pause Simulator' : 'Resume Simulator'}
        </Button>
    </div>
  );
}
