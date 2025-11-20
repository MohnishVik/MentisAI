
export type FocusState = 'focused' | 'distracted' | 'drowsy' | 'confused';

export interface EEGData {
  time: number;
  alpha: number;
  beta: number;
  theta: number;
}

export class Brain {
  private intervalId: NodeJS.Timeout | null = null;
  private time = 0;
  private state: FocusState = 'focused';
  private attention = 0.7;

  // New property to pause state changes
  public isPaused = false;

  // Callbacks to be set by the consumer (e.g., React context)
  public onData: (data: EEGData) => void = () => {};
  public onStateChange: (state: FocusState, attention: number) => void = () => {};

  start() {
    if (this.intervalId) return;
    this.intervalId = setInterval(() => this.tick(), 1000);
  }

  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  private tick() {
    this.time++;

    // 1. Only update state if not paused
    if (!this.isPaused) {
      const random = Math.random();
      if (random < 0.1) {
        this.state = 'distracted';
      } else if (random < 0.15) {
        this.state = 'drowsy';
      } else if (random < 0.2) {
        this.state = 'confused';
      } else if (this.state !== 'focused' && random < 0.5) {
        // Tendency to return to focus
        this.state = 'focused';
      }
    }

    // 2. Generate data based on the current state
    const data = this.generateData();
    this.onData(data);

    // 3. Classify and update attention score (this always runs)
    this.classify(data);
    
    // 4. Emit the latest state and attention score
    this.onStateChange(this.state, this.attention);
  }

  private generateData(): EEGData {
    // Simulate EEG data based on the current state
    let alpha, beta, theta;

    switch (this.state) {
      case 'focused':
        alpha = 5 + Math.random() * 2;
        beta = 15 + Math.random() * 5;
        theta = 3 + Math.random() * 2;
        break;
      case 'distracted':
        alpha = 8 + Math.random() * 4;
        beta = 10 + Math.random() * 4;
        theta = 8 + Math.random() * 3;
        break;
      case 'drowsy':
        alpha = 10 + Math.random() * 5;
        beta = 5 + Math.random() * 3;
        theta = 10 + Math.random() * 4;
        break;
      case 'confused':
        alpha = 9 + Math.random() * 3;
        beta = 8 + Math.random() * 3;
        theta = 9 + Math.random() * 3;
        break;
    }

    return { time: this.time, alpha, beta, theta };
  }

  private classify(data: EEGData) {
    // This is a stub for a real classifier (e.g., using TensorFlow.js)
    // For now, we'll derive attention from the simulated band powers
    const { alpha, beta, theta } = data;

    // Simple heuristic: High beta -> focused, High alpha/theta -> not focused
    const focusScore = beta / (alpha + theta + 0.1);

    // Normalize and smooth the attention score
    const normalizedAttention = Math.min(1, focusScore / 2);
    this.attention = this.attention * 0.7 + normalizedAttention * 0.3;
  }
}
