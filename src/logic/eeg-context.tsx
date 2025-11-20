
'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
} from 'react';
import { Brain, EEGData, FocusState } from '@/lib/brain';

const MAX_DATA_POINTS = 30;

interface EEGContextType {
  data: EEGData[];
  attention: number;
  state: FocusState;
  isDistracted: boolean;
  startSimulation: () => void;
  stopSimulation: () => void;
}

const EEGContext = createContext<EEGContextType | undefined>(undefined);

export function EEGProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<EEGData[]>([]);
  const [attention, setAttention] = useState(0.5);
  const [state, setState] = useState<FocusState>('focused');

  const brain = useMemo(() => new Brain(), []);

  const startSimulation = useCallback(() => {
    brain.start();
  }, [brain]);

  const stopSimulation = useCallback(() => {
    brain.stop();
  }, [brain]);

  useEffect(() => {
    brain.onData = (newDataPoint: EEGData) => {
      setData(prevData => {
        const updatedData = [...prevData, newDataPoint];
        if (updatedData.length > MAX_DATA_POINTS) {
          return updatedData.slice(updatedData.length - MAX_DATA_POINTS);
        }
        return updatedData;
      });
    };

    brain.onStateChange = (newState: FocusState, newAttention: number) => {
      setState(newState);
      setAttention(newAttention);
    };

    startSimulation();

    return () => {
      stopSimulation();
    };
  }, [brain, startSimulation, stopSimulation]);

  const value = {
    data,
    attention,
    state,
    isDistracted: state === 'distracted',
    startSimulation,
    stopSimulation,
  };

  return <EEGContext.Provider value={value}>{children}</EEGContext.Provider>;
}

export function useEEG() {
  const context = useContext(EEGContext);
  if (context === undefined) {
    throw new Error('useEEG must be used within an EEGProvider');
  }
  return context;
}
