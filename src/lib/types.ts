export type Role = "student" | "instructor" | "admin";

export interface UserProfile {
  displayName: string;
  email: string;
  role: Role;
  createdOn: string;
  lastActive: string;
  consent: {
    allowDerivedLearningData: boolean;
    consentTimestamp: string;
    consentVersion: string;
  };
  preferences: {
    darkMode: boolean;
  };
}

export interface LearningSessionEvent {
  state: "distracted" | "focused" | "drowsy";
  timestamp: string;
  actionTriggered: "quiz" | "explanation" | "cue" | "audio" | null;
}

export interface LearningSession {
  userId: string;
  courseId: string;
  startedOn: string;
  events: LearningSessionEvent[];
  isAnonymized: boolean;
}
