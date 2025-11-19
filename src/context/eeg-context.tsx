"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";
import type { EEGDataPoint, UserState } from "@/lib/types";

const MAX_DATA_POINTS = 50;
const ALL_STATES: UserState[] = ["focused", "distracted", "drowsy", "confused"];

// Simple rule-based classifier
function classifyState(data: EEGDataPoint[], forcedState?: UserState): UserState {
  if (forcedState) return forcedState;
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

const generateDataForState = (state: UserState): Omit<EEGDataPoint, 'timestamp'> => {
    switch(state) {
        case 'focused':
            return {
                alpha: 6 + Math.random() * 4, // high alpha
                beta: 2 + Math.random() * 4, // low-mid beta
                theta: 1 + Math.random() * 3, // low theta
                attention: 80 + Math.random() * 20, // high attention
            };
        case 'distracted':
            return {
                alpha: 2 + Math.random() * 3, // low alpha
                beta: 7 + Math.random() * 3, // high beta
                theta: 3 + Math.random() * 4, // mid theta
                attention: 20 + Math.random() * 30, // low attention
            };
        case 'drowsy':
             return {
                alpha: 4 + Math.random() * 3,
                beta: 2 + Math.random() * 3,
                theta: 7 + Math.random() * 3, // high theta
                attention: 10 + Math.random() * 20, // very low attention
            };
        case 'confused':
        default:
            return {
                alpha: Math.random() * 10,
                beta: Math.random() * 10,
                theta: Math.random() * 10,
                attention: Math.random() * 100,
            };
    }
}


interface EEGContextType {
  eegData: EEGDataPoint[];
  currentState: UserState;
  isRunning: boolean;
  setIsRunning: (running: boolean) => void;
  generationMode: UserState | 'random';
  setGenerationMode: (mode: UserState | 'random') => void;
  isInterventionOpen: boolean;
  setInterventionOpen: (open: boolean) => void;
  isDrowsyOpen: boolean;
  setDrowsyOpen: (open: boolean) => void;
  isConfusedOpen: boolean;
  setConfusedOpen: (open: boolean) => void;
}

const EEGContext = createContext<EEGContextType | undefined>(undefined);

export const EEGProvider = ({ children }: { children: React.ReactNode }) => {
  const [eegData, setEegData] = useState<EEGDataPoint[]>([]);
  const [currentState, setCurrentState] = useState<UserState>("focused");
  const dataHistoryRef = useRef<EEGDataPoint[]>([]);
  
  const [isRunning, setIsRunning] = useState(true);
  const [generationMode, setGenerationMode] = useState<UserState | 'random'>('random');

  const [isInterventionOpen, setInterventionOpen] = useState(false);
  const [isDrowsyOpen, setDrowsyOpen] = useState(false);
  const [isConfusedOpen, setConfusedOpen] = useState(false);
  const lastStateChangeRef = useRef<UserState | null>(null);

  const handleData = useCallback((newDataPoint: EEGDataPoint) => {
    setEegData((prevData) =>
      [...prevData, newDataPoint].slice(-MAX_DATA_POINTS)
    );
  }, []);

  const handleStateChange = useCallback((newState: UserState) => {
     if (lastStateChangeRef.current === newState) return;
    lastStateChangeRef.current = newState;
    
    setCurrentState(newState);

    if (isInterventionOpen || isDrowsyOpen || isConfusedOpen) return;

    if (newState === "distracted") {
      setInterventionOpen(true);
    } else if (newState === 'drowsy') {
      setDrowsyOpen(true);
    } else if (newState === 'confused') {
      setConfusedOpen(true);
    }
  }, [isInterventionOpen, isDrowsyOpen, isConfusedOpen]);

  useEffect(() => {
    if (!isRunning) return;

    const dataIntervalMs = generationMode === 'random' ? 1000 : 250;
    const stateIntervalMs = 10000;

    const dataInterval = setInterval(() => {
      let activeState: UserState;
      if (generationMode === 'random') {
        // In random mode, the state is driven by the state interval, not classification
        activeState = currentState; 
      } else {
        activeState = generationMode;
      }
      const newDataPoint = generateDataForState(activeState);
      const timedDataPoint = { ...newDataPoint, timestamp: Date.now() };
      dataHistoryRef.current = [...dataHistoryRef.current, timedDataPoint].slice(-50);
      handleData(timedDataPoint);
    }, dataIntervalMs);

    const classificationInterval = setInterval(() => {
        if (generationMode !== 'random') {
             const state = classifyState(dataHistoryRef.current, generationMode);
             handleStateChange(state);
        }
    }, 1000);

    let stateInterval: NodeJS.Timeout | null = null;
    if (generationMode === 'random') {
        stateInterval = setInterval(() => {
            const nextState = ALL_STATES[Math.floor(Math.random() * ALL_STATES.length)];
            handleStateChange(nextState);
        }, stateIntervalMs);
    }

    return () => {
      clearInterval(dataInterval);
      clearInterval(classificationInterval);
      if (stateInterval) clearInterval(stateInterval);
    };
  }, [handleData, handleStateChange, isRunning, generationMode, currentState]);

  const value = {
    eegData,
    currentState,
    isRunning,
    setIsRunning,
    generationMode,
    setGenerationMode,
    isInterventionOpen,
    setInterventionOpen,
    isDrowsyOpen,
    setDrowsyOpen,
    isConfusedOpen,
    setConfusedOpen,
  };

  return <EEGContext.Provider value={value}>{children}</EEGContext.Provider>;
};

export const useEEG = () => {
  const context = useContext(EEGContext);
  if (context === undefined) {
    throw new Error("useEEG must be used within an EEGProvider");
  }
  return context;
};
