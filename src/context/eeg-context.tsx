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
import { Brain } from "@/lib/brain";

const MAX_DATA_POINTS = 50;

interface EEGContextType {
  eegData: EEGDataPoint[];
  currentState: UserState;
  isRunning: boolean;
  setIsRunning: (running: boolean) => void;
  generationMode: UserState | "random";
  setGenerationMode: (mode: UserState | "random") => void;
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

  const [isRunning, setIsRunning] = useState(true);
  const [generationMode, setGenerationMode] = useState<UserState | "random">(
    "random"
  );

  const [isInterventionOpen, setInterventionOpen] = useState(false);
  const [isDrowsyOpen, setDrowsyOpen] = useState(false);
  const [isConfusedOpen, setConfusedOpen] = useState(false);
  
  const lastStateRef = useRef<UserState | null>(null);
  const brainRef = useRef<Brain | null>(null);

  const handleData = useCallback((newDataPoint: EEGDataPoint) => {
    setEegData((prevData) =>
      [...prevData, newDataPoint].slice(-MAX_DATA_POINTS)
    );
  }, []);

  const handleStateChange = useCallback((newState: UserState) => {
    if (lastStateRef.current === newState) return;
    lastStateRef.current = newState;
    setCurrentState(newState);

    // Prevent new dialogs from opening if one is already open
    if (isInterventionOpen || isDrowsyOpen || isConfusedOpen) return;

    if (newState === "distracted") {
      setInterventionOpen(true);
    } else if (newState === "drowsy") {
      setDrowsyOpen(true);
    } else if (newState === "confused") {
      setConfusedOpen(true);
    }
  }, [isInterventionOpen, isDrowsyOpen, isConfusedOpen]);

  // Initialize and manage the Brain instance
  useEffect(() => {
    if (!brainRef.current) {
        brainRef.current = new Brain({
            onData: handleData,
            onStateChange: handleStateChange,
        });
    }

    const brain = brainRef.current;

    if (isRunning) {
        brain.start();
    } else {
        brain.stop();
    }

    return () => {
        brain.stop();
    }
  }, [isRunning, handleData, handleStateChange]);

  // Update Brain mode when generationMode changes
  useEffect(() => {
    if (brainRef.current) {
        brainRef.current.setMode(generationMode);
    }
  }, [generationMode])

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
