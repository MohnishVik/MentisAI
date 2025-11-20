# Mentis AI: An Adaptive Learning PWA

![Mentis AI Logo](https://placehold.co/150x150/212121/FFFF00?text=MentisAI)

**Mentis AI** is a next-generation, privacy-first Progressive Web App (PWA) designed to revolutionize the learning experience. Built as a prototype for the **Nallas Hackathon**, it simulates a real-time connection to a user's cognitive state, offering intelligent, AI-powered interventions to enhance focus and comprehension.

This platform showcases a modern, high-tech interface and a robust backend to create an immersive and adaptive educational environment.

---

## Core Features

- **Real-time Neuro-Simulation Dashboard**: A stunning, high-contrast dashboard that visualizes simulated EEG (brainwave) data in real-time. Track Alpha, Beta, and Theta wave patterns and see your cognitive state change dynamically.

- **Dynamic Cognitive State Analysis**: The application intelligently classifies your mental state into one of four categories:
    - **Focused**: High concentration and optimal learning.
    - **Distracted**: Attention has drifted.
    - **Drowsy**: Energy levels are dipping.
    - **Confused**: The learning material may be challenging.

- **GenAI-Powered Interventions**: When the system detects a non-focused state, it triggers a contextual pop-up designed to get you back on track.
    - **Distraction?** Engage with a randomly selected quiz question on biology or the human brain to refocus your attention.
    - **Confusion?** Request a generative AI-powered analogy to simplify the complex topic you're studying.
    - **Drowsiness?** Receive a gentle prompt to take a short break or re-engage with the material.

- **Administrator Controls**: A protected admin panel allows for manual control over the global EEG simulation, perfect for demonstration purposes.

- **Modern & Installable (PWA)**: Built as a Progressive Web App, Mentis AI is fully installable on both mobile and desktop devices for a native-app-like experience.

- **Cutting-Edge Tech Stack**:
    - **Framework**: Next.js 15 (App Router)
    - **Styling**: Tailwind CSS with ShadCN UI components for a polished, modern look.
    - **AI**: Google's Genkit for defining and running generative AI flows.
    - **Authentication**: Mocked Firebase Authentication with multiple sign-in providers.

---

## Getting Started

Follow these steps to get the Mentis AI prototype running locally.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer)

### 1. Installation

First, clone the repository and install the necessary dependencies.

```bash
npm install
```

### 2. Configure Generative AI (Google AI)

To enable the generative AI features in future addition of the prototype, you will need a Google AI API key.

1.  Obtain an API key from [Google AI Studio](https://aistudio.google.com/app/apikey).
2.  Create a file named `.env` in the root of the project.
3.  Add your API key to the file like this:

    ```
    GOOGLE_API_KEY="YOUR_API_KEY_HERE"
    ```

### 3. Running the Application

This project uses Genkit for its AI flows, which runs as a separate server process. You will need to run two commands in separate terminal windows.

1.  **Terminal 1: Start the Genkit AI Server**
    This command starts the Genkit development server, which powers the AI analogy generation.
    ```bash
    npm run genkit:dev
    ```

2.  **Terminal 2: Start the Next.js Web Server**
    This command starts the main application.
    ```bash  
    npm run dev
    ```

3.  **Access the App**
    Open your browser and navigate to **http://localhost:9002**.

---

## How to Use and Test

### Logging In

Mentis AI provides several simulated login methods to test different user roles and scenarios.

1.  **Standard User Login**:
    -   **Email**: Any email address (e.g., `user@example.com`)
    -   **Password**: `password`
    -   This will log you in as a standard student.

2.  **Admin User Login**:
    -   **Email**: `admin@mentis.ai`
    -   **Password**: `password`
    -   This will grant you access to the Admin Dashboard to control the EEG simulation.

3.  **Demo Mode (Anonymous)**:
    -   Click the "Try Demo Mode" button on the login screen.
    -   You will be asked to consent to anonymized data collection.
    -   This provides a quick way to experience the app without creating an account.

### Exploring the App

-   **Dashboard**: After logging in, you'll land on the main dashboard. The EEG simulation starts automatically. Observe the chart and watch the "Live Status" change.
-   **Triggering Interventions**: Wait for the "Live Status" to change to "Distracted," "Confused," or "Drowsy." A pop-up will appear with a relevant intervention.
-   **Admin Panel**: If logged in as an admin, click the settings icon in the header to navigate to the admin page, where you can manually start and stop the global EEG simulation.

## Available Scripts

-   `npm run dev`: Starts the Next.js development server.
-   `npm run genkit:dev`: Starts the Genkit AI development server.
-   `npm run build`: Creates a production-ready build of the application.
-   `npm run start`: Starts the production server.
-   `npm run lint`: Lints the codebase for style and errors.
