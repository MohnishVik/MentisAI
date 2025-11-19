import type { User } from 'firebase/auth';

export type AppUser = User & {
  consent?: UserConsent;
};

export interface UserConsent {
  analytics: boolean;
  llm: boolean;
  recordings: boolean;
}

export interface EEGDataPoint {
  timestamp: number;
  alpha: number;
  beta: number;
  theta: number;
  attention: number;
}

export type UserState = "focused" | "distracted" | "drowsy" | "confused";
