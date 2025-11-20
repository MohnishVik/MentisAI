import type { EEGDataPoint, UserState } from "@/lib/types";

const ALL_STATES: UserState[] = ["focused", "distracted", "drowsy", "confused"];

interface BrainOptions {
  onData: (data: EEGDataPoint) => void;
  onStateChange: (state: UserState) => void;
}

/**
 * The Brain class simulates an EEG device, generates brainwave data,
 * and classifies the user's cognitive state.
 */
export class Brain {
  private onData: (data: EEGDataPoint) => void;
  private onStateChange: (state: UserState) => void;
  private dataHistory: EEGDataPoint[] = [];

  private isRunning: boolean = false;
  private generationMode: UserState | "random" = "random";
  private currentState: UserState = "focused";

  private dataInterval: NodeJS.Timeout | null = null;
  private classificationInterval: NodeJS.Timeout | null = null;
  private stateInterval: NodeJS.Timeout | null = null;

  constructor({ onData, onStateChange }: BrainOptions) {
    this.onData = onData;
    this.onStateChange = onStateChange;
  }

  public start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.setupIntervals();
  }

  public stop() {
    if (!this.isRunning) return;
    this.isRunning = false;
    this.clearIntervals();
  }

  public setMode(mode: UserState | "random") {
    this.generationMode = mode;
    // If we are already running, restart intervals with the new mode
    if (this.isRunning) {
      this.clearIntervals();
      this.setupIntervals();
    }
  }

  private clearIntervals() {
    if (this.dataInterval) clearInterval(this.dataInterval);
    if (this.classificationInterval) clearInterval(this.classificationInterval);
    if (this.stateInterval) clearInterval(this.stateInterval);
    this.dataInterval = null;
    this.classificationInterval = null;
    this.stateInterval = null;
  }

  private setupIntervals() {
    const dataIntervalMs = this.generationMode === "random" ? 1000 : 250;
    const stateIntervalMs = 10000;

    this.dataInterval = setInterval(() => {
      this.generateDataPoint();
    }, dataIntervalMs);

    this.classificationInterval = setInterval(() => {
      this.classify();
    }, 1000);

    if (this.generationMode === "random") {
      this.stateInterval = setInterval(() => {
        const nextState =
          ALL_STATES[Math.floor(Math.random() * ALL_STATES.length)];
        this.currentState = nextState;
      }, stateIntervalMs);
    }
  }

  private generateDataPoint() {
    let activeState: UserState;
    if (this.generationMode === "random") {
      activeState = this.currentState;
    } else {
      activeState = this.generationMode;
    }
    const newData = this.generateDataForState(activeState);
    const timedDataPoint = { ...newData, timestamp: Date.now() };

    this.dataHistory = [...this.dataHistory, timedDataPoint].slice(-50);
    this.onData(timedDataPoint);
  }

  private classify() {
    let classifiedState: UserState;
    if (this.generationMode !== "random") {
      classifiedState = this.generationMode;
    } else {
       if (this.dataHistory.length < 4) {
        classifiedState = "confused";
       } else {
        const recentData = this.dataHistory.slice(-4);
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

        if (avg.attention < 30 && avg.theta > 7) classifiedState = "drowsy";
        else if (avg.attention < 50 && avg.beta > 7) classifiedState = "distracted";
        else if (avg.attention > 80 && avg.alpha > 6) classifiedState = "focused";
        else classifiedState = this.currentState; // hold current state if no clear pattern
       }
    }
     if (this.currentState !== classifiedState) {
        this.currentState = classifiedState;
        this.onStateChange(this.currentState);
    }
  }

  private generateDataForState(state: UserState): Omit<EEGDataPoint, "timestamp"> {
    switch (state) {
      case "focused":
        return {
          alpha: 6 + Math.random() * 4, // high alpha
          beta: 2 + Math.random() * 4, // low-mid beta
          theta: 1 + Math.random() * 3, // low theta
          attention: 80 + Math.random() * 20, // high attention
        };
      case "distracted":
        return {
          alpha: 2 + Math.random() * 3, // low alpha
          beta: 7 + Math.random() * 3, // high beta
          theta: 3 + Math.random() * 4, // mid theta
          attention: 20 + Math.random() * 30, // low attention
        };
      case "drowsy":
        return {
          alpha: 4 + Math.random() * 3,
          beta: 2 + Math.random() * 3,
          theta: 7 + Math.random() * 3, // high theta
          attention: 10 + Math.random() * 20, // very low attention
        };
      case "confused":
      default:
        return {
          alpha: Math.random() * 10,
          beta: Math.random() * 10,
          theta: Math.random() * 10,
          attention: Math.random() * 100,
        };
    }
  }
}