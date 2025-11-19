"use server";

import { generateLearningAnalogy } from "@/ai/flows/generate-learning-analogy";
import { getFirestore, doc, getDoc } from "firebase/firestore";
import { getApps, initializeApp, getApp } from "firebase/app";

// This server action uses the Firebase client SDK.
// In a production app, you would want to use the Firebase Admin SDK
// to securely verify the user's identity via an ID token.
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

interface ActionInput {
  topic: string;
  uid: string;
}

interface ActionResult {
  analogy?: string;
  error?: string;
}

export async function getAnalogyAction(
  input: ActionInput
): Promise<ActionResult> {
  const { topic, uid } = input;

  // TODO: SECURITY - In a real app, you MUST verify the user's identity.
  // This would typically involve the client sending a Firebase ID token,
  // and the server using the Firebase Admin SDK to verify it.
  // For this hackathon demo, we are trusting the UID from the client.

  try {
    const userRef = doc(db, `users/${uid}`);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      return { error: "User not found." };
    }

    const userData = userSnap.data();
    if (!userData.consent?.llm) {
      return { error: "LLM consent not provided. Please update your settings." };
    }
    
    // Add a check for analytics consent before logging
    // if (userData.consent?.analytics) {
    //   // TODO: Log anonymized metadata to /sessions/{sessionId}
    // }

    // Call the Genkit flow to generate the analogy
    const result = await generateLearningAnalogy({
      topic,
      difficulty: "easy",
    });

    return { analogy: result.analogy };
  } catch (error: any) {
    console.error("Error in getAnalogyAction:", error);
    return {
      error: error.message || "An unexpected error occurred on the server.",
    };
  }
}
