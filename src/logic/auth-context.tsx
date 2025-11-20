"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import type { Role } from "@/lib/types";

// 1. Types
interface MockUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  role: Role;
  isAnonymous: boolean;
}

interface AuthContextType {
  user: MockUser | null;
  isLoading: boolean;
  signIn: (email: string, pass: string) => Promise<void>;
  signUp: (name: string, email: string, pass: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signInAnonymously: () => Promise<void>;
  signOut: () => Promise<void>;
}

// 2. Context Definition
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// 3. Auth Provider Component
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<MockUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate checking for a logged-in user on component mount
    try {
      const storedUser = localStorage.getItem("mentis-user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem("mentis-user");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateUser = (newUser: MockUser | null) => {
    setUser(newUser);
    if (newUser) {
      localStorage.setItem("mentis-user", JSON.stringify(newUser));
    } else {
      localStorage.removeItem("mentis-user");
    }
  };

  const signIn = async (email: string, pass: string): Promise<void> => {
    setIsLoading(true);
    // Simulate network delay
    await new Promise((res) => setTimeout(res, 1000));
    if (email === "admin@mentis.ai" && pass === "password") {
       updateUser({
        uid: "admin-uid",
        email: "admin@mentis.ai",
        displayName: "Admin User",
        role: "admin",
        isAnonymous: false,
      });
    } else if (pass === "password") {
       updateUser({
        uid: `uid-${email}`,
        email,
        displayName: email.split("@")[0],
        role: "student",
        isAnonymous: false,
      });
    } else {
      setIsLoading(false);
      throw new Error("Invalid credentials. Hint: use 'password'.");
    }
    setIsLoading(false);
  };

  const signUp = async (name: string, email: string, pass: string): Promise<void> => {
    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 1000));
    console.log("Mock sign up for:", { name, email });
    // In a real app, you'd create a user here.
    // For now, we just log it and the user can sign in.
    setIsLoading(false);
  };

  const signInWithGoogle = async (): Promise<void> => {
    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 500));
    updateUser({
      uid: "google-uid-123",
      email: "google.user@example.com",
      displayName: "Google User",
      role: "student",
      isAnonymous: false,
    });
    setIsLoading(false);
  };
  
  const signInAnonymously = async (): Promise<void> => {
    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 500));
    updateUser({
      uid: `anon-uid-${Date.now()}`,
      email: null,
      displayName: "Demo User",
      role: "student",
      isAnonymous: true,
    });
    setIsLoading(false);
  };

  const signOut = async (): Promise<void> => {
    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 500));
    updateUser(null);
    setIsLoading(false);
  };

  const value = {
    user,
    isLoading,
    signIn,
    signUp,
    signInWithGoogle,
    signInAnonymously,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// 4. Custom Hook
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
