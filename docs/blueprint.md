# **App Name**: NeuroFocus PWA

## Core Features:

- User Authentication: Secure sign-in with email/password and Google; store consent preferences in Firestore.
- EEG Simulation: Simulate EEG data (alpha, beta, theta, attention) for demo purposes.
- State Classification: Classify user state (focused, distracted, drowsy, confused) using a tiny client-side model.
- Privacy Consent: Manage user consent for analytics and LLM usage, storing preferences in Firestore.
- Real-time Graph Display: Display live graph of EEG data and classified states.
- Intervention Quiz: Provide a quiz intervention upon detection of a 'distracted' state.
- Analogy Generation: Generate an analogy related to a given topic when requested; AI tool verifies user consent before generating.
- Session Logging: Log anonymized session metadata to Firestore based on user consent.

## Style Guidelines:

- Primary color: Deep indigo (#3F51B5) for focus and calm.
- Background color: Light gray (#F0F2F5) for clean readability.
- Accent color: Soft violet (#9575CD) for subtle highlights and interactive elements.
- Body and headline font: 'Inter', a grotesque-style sans-serif for its neutral, machined look.
- Use minimalist icons to represent EEG bands and mental states.
- Employ a clean, card-based layout to organize EEG data, visualizations, and interventions.
- Subtle animations to highlight changes in user state and provide feedback for interventions.