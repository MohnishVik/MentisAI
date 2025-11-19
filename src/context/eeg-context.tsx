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
  alpha: 6 + Math.random() * 4, // high alpha
  beta: 2 + Math.random() * 4, // low-mid beta
  theta: 1 + Math.random() * 3, // low theta
  attention: 80 + Math.random() * 20, // high attention
});

// Function to generate a more "distracted" data pattern
const generateDistractedData = () => ({
  alpha: 2 + Math.random() * 3, // low alpha
  beta: 7 + Math.random() * 3, // high beta
  theta: 3 + Math.random() * 4, // mid theta
  attention: 20 + Math.random() * 30, // low attention
});


interface EEGContextType {
  eegData: EEGDataPoint[];
  currentState: UserState;
  isRunning: boolean;
  setIsRunning: (running: boolean) => void;
  generationMode: 'random' | 'focused' | 'distracted';
  setGenerationMode: (mode: 'random' | 'focused' | 'distracted') => void;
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
  const [generationMode, setGenerationMode] = useState<'random' | 'focused' | 'distracted'>('random');

  const [isInterventionOpen, setInterventionOpen] = useState(false);
  const [isDrowsyOpen, setDrowsyOpen] = useState(false);
  const [isConfusedOpen, setConfusedOpen] = useState(false);

  const handleData = useCallback((newDataPoint: EEGDataPoint) => {
    setEegData((prevData) =>
      [...prevData, newDataPoint].slice(-MAX_DATA_POINTS)
    );
  }, []);

  const handleStateChange = useCallback((newState: UserState) => {
    setCurrentState(newState);
    if (newState === "distracted") {
      setInterventionOpen(true);
    } else if (newState === 'drowsy') {
      setDrowsyOpen(true);
    } else if (newState === 'confused') {
      setConfusedOpen(true);
    }
  }, []);

  useEffect(() => {
    if (!isRunning) return;

    const dataIntervalMs = generationMode === 'random' ? 10000 : 250;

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
      handleData(timedDataPoint);
    }, dataIntervalMs);

    const classificationInterval = setInterval(() => {
      const state = classifyState(dataHistoryRef.current);
      handleStateChange(state);
    }, 1000);

    return () => {
      clearInterval(dataInterval);
      clearInterval(classificationInterval);
    };
  }, [handleData, handleStateChange, isRunning, generationMode]);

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
