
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
  isDialogOpen: boolean;
  setIsDialogOpen: (isOpen: boolean) => void;
  startSimulation: () => void;
  stopSimulation: () => void;
}

const EEGContext = createContext<EEGContextType | undefined>(undefined);

export function EEGProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<EEGData[]>([]);
  const [attention, setAttention] = useState(0.5);
  const [state, setState] = useState<FocusState>('focused');
  
  const [isInterventionActive, _setInterventionActive] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const cooldownTimer = useRef<NodeJS.Timeout | null>(null);

  const brain = useMemo(() => new Brain(), []);

  const setInterventionActive = useCallback((isActive: boolean) => {
    if (isActive) {
      if (cooldownTimer.current) {
        clearTimeout(cooldownTimer.current);
        cooldownTimer.current = null;
      }
      _setInterventionActive(true);
    } else {
      if (!cooldownTimer.current) {
        cooldownTimer.current = setTimeout(() => {
          _setInterventionActive(false);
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

    brain.onStateChange = (newState: FocusState, newAttention: number) => {
      // The state should always update based on the brain simulation,
      // The intervention dialog logic will decide whether to show based on this state.
      setState(newState);
      setAttention(newAttention);
    };
    
    // Pause the brain's state-changing mechanism only when the dialog is open
    brain.isPaused = isDialogOpen;


    startSimulation();

    return () => {
      stopSimulation();
      if (cooldownTimer.current) {
        clearTimeout(cooldownTimer.current);
      }
    };
  }, [brain, startSimulation, stopSimulation, isDialogOpen]);

  const value = {
    data,
    attention,
    state,
    isDistracted: state === 'distracted',
    isInterventionActive,
    setInterventionActive,
    isDialogOpen,
    setIsDialogOpen,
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
