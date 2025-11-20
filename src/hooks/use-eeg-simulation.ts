'use client';

import { useState, useEffect, useRef } from 'react';
import { EegDataType, StateHistoryType } from '@/components/session/eeg-data-chart';
import { MentalState } from '@/components/session/state-badge';

const DATA_INTERVAL = 1000; // ms
const DATA_WINDOW = 60; // seconds

// Simple state classifier
function classifyState(attention: number): MentalState {
  if (attention > 0.7) return 'focused';
  if (attention > 0.4) return 'distracted';
  if (attention > 0.2) return 'drowsy';
  return 'confused';
}

function generateEegData(
    prevState: { alpha: number; beta: number; theta: number },
    attention: number
  ): { alpha: number; beta: number; theta: number } {
    // Simulate data based on attention
    const focusedFactor = attention * 2; // scale up to see more effect
    const unfocusedFactor = 1 - attention;

    // Beta waves are associated with focus
    let newBeta = prevState.beta + (focusedFactor * 0.1 - (unfocusedFactor * 0.05) - (Math.random() - 0.5) * 0.1);
    
    // Alpha and Theta with relaxation or drowsiness
    let newAlpha = prevState.alpha + (unfocusedFactor * 0.1 - (focusedFactor * 0.05) - (Math.random() - 0.5) * 0.1);
    let newTheta = prevState.theta + (unfocusedFactor * 0.08 - (focusedFactor * 0.03) - (Math.random() - 0.5) * 0.1);
    
    // Clamp values
    newAlpha = Math.max(0, Math.min(newAlpha, 2 + Math.random() * 0.5));
    newBeta = Math.max(0, Math.min(newBeta, 2.5 + Math.random() * 0.5));
    newTheta = Math.max(0, Math.min(newTheta, 1.5 + Math.random() * 0.5));

    return { alpha: newAlpha, beta: newBeta, theta: newTheta };
}


export function useEegSimulation() {
  const [eegData, setEegData] = useState<EegDataType[]>([]);
  const [stateHistory, setStateHistory] = useState<StateHistoryType[]>([]);
  const [attentionScore, setAttentionScore] = useState(0.8); // Start high
  const [currentState, setCurrentState] = useState<MentalState>('focused');
  
  const eegValuesRef = useRef({ alpha: 1, beta: 1.5, theta: 0.5 });
  const timeRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      // 1. Update attention score with some randomness
      setAttentionScore(prev => {
        const change = (Math.random() - 0.5) * 0.2; // more variance
        return Math.max(0, Math.min(1, prev + change));
      });
      
      // 2. Generate new EEG data based on attention
      eegValuesRef.current = generateEegData(eegValuesRef.current, attentionScore);
      
      // 3. Classify the current state
      const newState = classifyState(attentionScore);
      setCurrentState(newState);

      // 4. Update data for charts
      timeRef.current += 1;
      const newTime = timeRef.current % DATA_WINDOW;

      const newEegEntry = { time: String(newTime), ...eegValuesRef.current };
       setEegData(prev => {
        const newHistory = [...prev, newEegEntry];
        if (newHistory.length > DATA_WINDOW) {
            return newHistory.slice(newHistory.length - DATA_WINDOW);
        }
        return newHistory;
      });

      const stateMap: Record<MentalState, number> = { focused: 0, distracted: 1, drowsy: 2, confused: 3 };
      const newStateEntry = { time: String(newTime), state: stateMap[newState] };
      setStateHistory(prev => {
        const newHistory = [...prev, newStateEntry];
        if (newHistory.length > DATA_WINDOW) {
            return newHistory.slice(newHistory.length - DATA_WINDOW);
        }
        return newHistory;
      });


    }, DATA_INTERVAL);

    return () => clearInterval(interval);
  }, [attentionScore]);

  return { eegData, currentState, attentionScore, stateHistory };
}
