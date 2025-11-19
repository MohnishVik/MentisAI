import { initializeApp, getApps, getApp } from "firebase/app";
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  type User
} from "firebase/auth";
import { getFirestore, doc, setDoc, getDoc } from "firebase/firestore";
import type { UserConsent } from "./types";

const firebaseConfig = {
  // TODO: PASTE YOUR FIREBASE CONFIGURATION OBJECT HERE
  // You can find this in your Firebase project settings.
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
export const db = getFirestore(app);

export const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    await checkAndCreateUserDocument(user);
    return user;
  } catch (error) {
    console.error("Error signing in with Google", error);
    return null;
  }
};

export const signUpWithEmail = async (email: string, password: string): Promise<User | null> => {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    const user = result.user;
    await checkAndCreateUserDocument(user, { create: true });
    return user;
  } catch (error) {
    console.error("Error signing up with email and password", error);
    throw error;
  }
};

export const signInWithEmail = async (email: string, password: string): Promise<User | null> => {
    try {
        const result = await signInWithEmailAndPassword(auth, email, password);
        await checkAndCreateUserDocument(result.user);
        return result.user;
    } catch (error) {
        console.error("Error signing in with email and password", error);
        throw error;
    }
};

export const signOut = async () => {
  try {
    await firebaseSignOut(auth);
  } catch (error) {
    console.error("Error signing out", error);
  }
};

export const checkAndCreateUserDocument = async (user: User, options: { create?: boolean } = {}) => {
  const userRef = doc(db, `users/${user.uid}`);
  const userSnap = await getDoc(userRef);

  if (!userSnap.exists() && options.create) {
    const { email, displayName, photoURL } = user;
    try {
      await setDoc(userRef, {
        uid: user.uid,
        email,
        displayName,
        photoURL,
        createdAt: new Date(),
        consent: {
          analytics: false,
          llm: false,
          recordings: false
        }
      });
    } catch (error) {
      console.error("Error creating user document", error);
    }
  }
  return userSnap;
};

export const updateUserConsent = async (uid: string, consent: UserConsent) => {
  const userRef = doc(db, `users/${uid}`);
  try {
    await setDoc(userRef, { consent }, { merge: true });
  } catch (error) {
    console.error("Error updating user consent:", error);
    throw error;
  }
};

export const getUserConsent = async (uid: string): Promise<UserConsent | null> => {
    const userRef = doc(db, `users/${uid}`);
    const userSnap = await getDoc(userRef);
    if(userSnap.exists() && userSnap.data().consent) {
        return userSnap.data().consent as UserConsent;
    }
    return null;
}
