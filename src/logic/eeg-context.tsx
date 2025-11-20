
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
  isDialogOpen: boolean;
  interventionType: FocusState | null;
  closeIntervention: () => void;
  startSimulation: () => void;
  stopSimulation: () => void;
}

const EEGContext = createContext<EEGContextType | undefined>(undefined);

export function EEGProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<EEGData[]>([]);
  const [attention, setAttention] = useState(0.7);
  const [state, setState] = useState<FocusState>('focused');
  
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [interventionType, setInterventionType] = useState<FocusState | null>(null);
  
  // This ref now tracks whether an intervention is on cooldown.
  const isInterventionOnCooldown = useRef(false);

  const brain = useMemo(() => new Brain(), []);

  // This function is called by the dialog when it's closed by the user.
  const closeIntervention = useCallback(() => {
    setIsDialogOpen(false);
    setInterventionType(null);
    isInterventionOnCooldown.current = true; // Start the cooldown

    // After the cooldown period, reset the flag.
    setTimeout(() => {
      isInterventionOnCooldown.current = false;
    }, INTERVENTION_COOLDOWN);
  }, []);

  const startSimulation = useCallback(() => {
    brain.start();
  }, [brain]);

  const stopSimulation = useCallback(() => {
    brain.stop();
  }, [brain]);

  useEffect(() => {
    // Brain callback to update chart data
    brain.onData = (newDataPoint: EEGData) => {
      setData(prevData => {
        const updatedData = [...prevData, newDataPoint];
        if (updatedData.length > MAX_DATA_POINTS) {
          return updatedData.slice(updatedData.length - MAX_DATA_POINTS);
        }
        return updatedData;
      });
    };

    // Brain callback to update state and trigger interventions
    brain.onStateChange = (newState: FocusState, newAttention: number) => {
      setState(newState);
      setAttention(newAttention);

      // Check if an intervention should be triggered
      const shouldTrigger = 
        newState !== 'focused' && 
        !isInterventionOnCooldown.current && 
        !isDialogOpen;

      if (shouldTrigger) {
        setInterventionType(newState); // Set the type of intervention
        setIsDialogOpen(true); // Open the dialog
      }
    };
    
    // Tell the brain simulation whether to pause its state-changing logic
    brain.isPaused = isDialogOpen;

    // Start the simulation when the component mounts
    startSimulation();

    // Clean up on unmount
    return () => {
      stopSimulation();
    };
  }, [brain, startSimulation, stopSimulation, isDialogOpen]);

  const value = {
    data,
    attention,
    state,
    isDialogOpen,
    interventionType,
    closeIntervention,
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
