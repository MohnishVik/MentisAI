
'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
} from 'react';
import { Brain, EEGData, FocusState } from '@/lib/brain';

const MAX_DATA_POINTS = 30;
const INTERVENTION_COOLDOWN = 10000; // 10 seconds

interface EEGContextType {
  data: EEGData[];
  attention: number;
  state: FocusState;
  isDistracted: boolean;
  isInterventionActive: boolean;
  setInterventionActive: (isActive: boolean) => void;
  startSimulation: () => void;
  stopSimulation: () => void;
}

const EEGContext = createContext<EEGContextType | undefined>(undefined);

export function EEGProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<EEGData[]>([]);
  const [attention, setAttention] = useState(0.5);
  const [state, setState] = useState<FocusState>('focused');
  
  // New state to manage intervention lifecycle
  const [isInterventionActive, _setInterventionActive] = useState(false);
  const cooldownTimer = useRef<NodeJS.Timeout | null>(null);

  const brain = useMemo(() => new Brain(), []);

  // Wrap the state setter to manage cooldown
  const setInterventionActive = useCallback((isActive: boolean) => {
    if (isActive) {
      // If we are activating an intervention, clear any existing cooldown timer
      if (cooldownTimer.current) {
        clearTimeout(cooldownTimer.current);
        cooldownTimer.current = null;
      }
      _setInterventionActive(true);
    } else {
      // If we are deactivating, don't set to false immediately.
      // Instead, start a cooldown timer. The state remains active during cooldown.
      if (!cooldownTimer.current) {
        cooldownTimer.current = setTimeout(() => {
          _setInterventionActive(false); // Set to false only after cooldown
          cooldownTimer.current = null;
        }, INTERVENTION_COOLDOWN);
      }
    }
  }, []);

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

    // The brain's state change will only be processed if an intervention is not active
    brain.onStateChange = (newState: FocusState, newAttention: number) => {
      if (!isInterventionActive) {
        setState(newState);
      }
      setAttention(newAttention);
    };
    
    // Pass the active state to the brain so it can pause itself
    brain.isPaused = isInterventionActive;


    startSimulation();

    return () => {
      stopSimulation();
      if (cooldownTimer.current) {
        clearTimeout(cooldownTimer.current);
      }
    };
  }, [brain, startSimulation, stopSimulation, isInterventionActive]);

  const value = {
    data,
    attention,
    state,
    isDistracted: state === 'distracted',
    isInterventionActive,
    setInterventionActive,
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
