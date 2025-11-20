
'use server';
/**
 * @fileoverview This file initializes the Genkit AI instance with plugins.
 * It ensures that the AI capabilities are configured and available for use
 * throughout the server-side of the application.
 */

import { genkit, Ai } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';
import next from '@genkit-ai/next';

// This is the global AI instance that will be used throughout the app.
// It is configured with the Google AI plugin and the Next.js plugin for integration.
export const ai: Ai = genkit({
  plugins: [
    googleAI(),
    next({
      // We are not using experimental Next.js features for now.
    }),
  ],
  // We can enable logging for debugging purposes during development.
  // In production, this should be set to 'warn' or 'error'.
  // logLevel: 'debug',
  // This prevents Genkit from trying to write trace data to a file system
  // that may not be available in a serverless environment.
  // enableTracing: false,
});
