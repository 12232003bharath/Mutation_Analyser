# 3D Viewer Architecture & Data Flow

## 1. High-Level Architecture
The 3D interactive viewer bridges the gap between raw Machine Learning numbers and human-readable biological visualization. It utilizes **React (TypeScript)** for state management and **3Dmol.js (WebGL)** for hardware-accelerated 3D rendering.

## 2. Component Structure
The UI is built using a side-by-side component architecture in `ProteinViewer.tsx`:
*   **Left Component (Founder):** Represents the wild-type (original) SARS-CoV-2 Spike Protein (PDB: 6VXX).
*   **Right Component (Mutant):** Represents the simulated mutation, visually scaled to demonstrate physical crowding.
*   **State Management:** Both viewers are managed using React's `useRef` hook. Unlike `useState`, `useRef` allows us to hold onto the mutable WebGL canvas instance without triggering infinite re-renders every time the user rotates the 3D model with their mouse.

## 3. Data Flow (Backend to WebGL)
1.  **AI Prediction (Backend):** The FastAPI server predicts the fitness and calculates `delta_weight` and `delta_hydro`. We modified the `/api/predict` endpoint to explicitly return these delta values in the JSON payload.
2.  **State Update (Frontend):** `App.tsx` receives the JSON and updates the `result` state, which is passed as a prop down to `ProteinViewer.tsx`.
3.  **Dynamic Rendering (WebGL):** 
    *   The `useEffect` hook in `ProteinViewer` listens for changes to the `result` prop.
    *   It calculates a `mutantRadius` based on the AI's `delta_weight`.
    *   It uses `window.$3Dmol.download()` to fetch the massive `.pdb` file from the global Protein Data Bank asynchronously.
    *   It executes `.setStyle()` to highlight the exact `aa_site` in the 3D space, applying the dynamically calculated radius and color (Red for heavy/clash, Orange for shrinking).

## 4. Why 3Dmol.js over Three.js?
While Three.js is the standard for web 3D, it only understands raw polygons. **3Dmol.js** is specifically designed for bioinformatics. It natively understands `.pdb` (Protein Data Bank) files, atomic structures, and amino acid sequences (e.g., `resi: "614"`). Rebuilding this logic from scratch in Three.js would take months.
