# NeuroFocus PWA - Firebase Studio Demo

This is a Next.js starter project for a privacy-first PWA demo called **NeuroFocus**. It's built to be deployed on Firebase and leverages modern web technologies for a fast, installable, and interactive experience.

This project was generated in Firebase Studio.

## Features

- **PWA Ready**: Installable on mobile and desktop.
- **Firebase Integration**: Authentication and Firestore.
- **Real-time EEG Simulation**: A dashboard that simulates brainwave data.
- **AI-Powered Interventions**: Uses Genkit to provide learning analogies when a user is distracted, with a strong emphasis on user consent.
- **Modern Tech Stack**: Next.js App Router, TypeScript, TailwindCSS, and ShadCN UI.

## Getting Started

Follow these steps to get the demo running locally.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer)
- [Firebase CLI](https://firebase.google.com/docs/cli) for emulator and deployment support.

### 1. Installation

Clone the repository and install the dependencies:

```bash
npm install
```

### 2. Configure Firebase

1.  Create a new Firebase project in the [Firebase Console](https://console.firebase.google.com/).
2.  Enable **Authentication** (Email/Password and Google providers).
3.  Enable **Firestore**.
4.  Navigate to **Project Settings** > **Your apps**.
5.  Create a new **Web app**.
6.  Copy the `firebaseConfig` object.
7.  Paste it into `src/lib/firebase.ts`, replacing the placeholder `TODO`.

```typescript
// src/lib/firebase.ts

const firebaseConfig = {
  // TODO: PASTE YOUR FIREBASE CONFIGURATION OBJECT HERE
  apiKey: "AIza....",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "...",
  appId: "1:...",
};
```

### 3. Configure GenAI (Google AI)

1.  Obtain an API key from [Google AI Studio](https://aistudio.google.com/app/apikey).
2.  Create a `.env.local` file in the root of the project.
3.  Add your API key to the file:

```
GOOGLE_API_KEY="YOUR_API_KEY_HERE"
```

### 4. Run Locally

This project uses Genkit for its AI flow, which runs in a separate process.

1.  **Start the Genkit server** (for AI functionality):
    ```bash
    npm run genkit:dev
    ```

2.  **Start the Next.js development server** in a new terminal:
    ```bash
    npm run dev
    ```

3.  Open your browser to [http://localhost:9002](http://localhost:9002) to see the application.

## Available Scripts

- `npm run dev`: Starts the Next.js development server.
- `npm run genkit:dev`: Starts the Genkit development server.
- `npm run build`: Creates a production build of the app.
- `npm run start`: Starts the production server.
- `npm run lint`: Lints the codebase.
