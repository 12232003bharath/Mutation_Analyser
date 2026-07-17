# Last Minute Revision: 3D WebGL Integration

*(Read this quickly before you present the app to your interviewer).*

## 1. 3D Viewer Basics
*   **Library:** `3Dmol.js` (loaded via CDN, not NPM).
*   **Protein File:** `pdb:6VXX` (The official X-Ray structure of the wild-type COVID-19 Spike Protein).
*   **Architecture:** Two side-by-side viewers (Original vs Mutated).

## 2. React Integration (The `useRef` trick)
*   **Do not use `useState`** for the 3D canvas! It triggers infinite re-renders and will crash the browser.
*   **Use `useRef`** to hold the DOM element and the WebGL instance persistently without triggering a React render cycle.
*   **TypeScript Hack:** Use `declare global { interface Window { $3Dmol: any; } }` so TS doesn't panic about the CDN script.

## 3. How the "Fake" Mutation Works (Crucial)
If asked: *"Did you calculate the physical protein fold?"*
**Say No.** 
*   Tell them true physical folding requires AlphaFold. 
*   Tell them you built a **Visual Data Simulator**. 
*   The Backend passes the `delta_weight`. 
*   The Frontend scales the radius of the red highlighted sphere mathematically based on that weight.
*   This visually represents the **biological shock** of the mutation without pretending to be a supercomputer.

## 4. Vocabulary to Drop in the Interview
*   **Steric Clash:** Use this word! It means "physical crowding." Explain that the bulging red sphere on the right side represents steric clash because the mutated amino acid is too large for its space.
*   **Asynchronous Fetching:** Mention that `window.$3Dmol.download()` is asynchronous and pulls the massive `.pdb` text file directly from the global RCSB database on load.
*   **Defensive UI Programming:** Mention that you used `Math.max()` and `Math.min()` to "clamp" the radius of the mutated sphere so a massive outlier data point doesn't break the UI.
