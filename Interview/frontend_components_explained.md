# Interview Prep: Frontend Architecture & Components

When the interviewer asks about your frontend architecture, user experience, and design decisions, refer to this document. It breaks down the key aspects of the Vite/React application and the reasoning behind them.

## 1. Architectural Stack Selection
**Why Vite + React?**
*   **Interview explanation:** *"For the MVP, I needed an extremely fast and lightweight framework. Vite provides near-instant Hot Module Replacement (HMR) and optimized build times. By pairing it with React, I created a highly responsive Single Page Application (SPA) that doesn't suffer from the heavy server-side-rendering (SSR) overhead of frameworks like Next.js, which would have been overkill for this specific dashboard."*

## 2. Core Dashboard Components (`App.tsx`)

### The State Management (React `useState`)
*   **What it handles:** Manages the `formData` (the sequence input), the `loading` state during API calls, the `result` payload from the AI, and error handling.
*   **Interview explanation:** *"I kept the state management localized using React Hooks (`useState`) instead of introducing complex libraries like Redux. This ensures the component remains highly cohesive. The state seamlessly tracks the user's input sequence and binds directly to the UI for instantaneous feedback."*

### The `handlePredict` Function (API Integration)
*   **What it handles:** Uses `axios` to intercept the form submission, triggers a loading spinner, posts the mutation data to the Python FastAPI backend, and updates the UI with the AI's prediction.
*   **Interview explanation:** *"I implemented an asynchronous handler to communicate with the FastAPI backend. It's wrapped in a try/catch block to ensure robust error handling. While the AI is calculating the feature engineering and predictions, the function triggers a loading state that provides visual feedback to the user, ensuring a smooth UX."*

### The Explainable AI (XAI) UI Element
*   **What it handles:** A specific UI box that parses the `xai_explanation` from the backend and displays it to the user.
*   **Interview explanation:** *"One of the most critical aspects of modern AI is transparency. I designed a dedicated 'Explainable AI Insight' component that dynamically renders the backend's rationale. This shows that the project isn't just a black box, but a transparent tool that biologists or doctors could trust by seeing the chemical property shifts (weight/hydrophobicity) that influenced the risk score."*

### The `Recharts` Visualization Component
*   **What it handles:** An interactive, smooth area chart that graphs the fitness scores across different mutation positions.
*   **Interview explanation:** *"Raw numbers are hard to interpret. I integrated `Recharts` to provide a spatial context of the mutation hotspots. I styled the chart with SVG gradients that match the premium dark-theme aesthetic, ensuring the data visualization is both beautiful and highly readable."*

## 3. UI/UX Design System (`index.css`)
**Why Vanilla CSS with Glassmorphism?**
*   **Interview explanation:** *"I engineered a custom design system using pure CSS rather than relying on heavy utility frameworks. I implemented a **Glassmorphism** design (using `backdrop-filter: blur`) over a dynamic radial-gradient background. This gives the application an incredibly premium, modern feel. Furthermore, I built dynamic color-coding for the Risk Badges (Red for High, Green for Low) to minimize cognitive load, allowing the user to instantly understand the threat level of a mutation."*
