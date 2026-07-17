# WebGL & React Technical Deep Dive

## 1. Why `useRef` over `useState` for 3D?
In standard React, if you want to store data that changes, you use `useState`. However, when dealing with external WebGL libraries (like Three.js or 3Dmol.js), using `useState` is a disaster.
*   **The Problem:** Every time a `useState` variable updates, React re-renders the entire component. A 3D viewer is constantly updating (every time you move the mouse 1 pixel to rotate the model). If you put the WebGL instance in `useState`, React would destroy and recreate the massive 3D canvas 60 times a second, crashing the browser.
*   **The Solution:** We use `useRef` for both the DOM element (`founderRef`) and the WebGL instance (`founderInstance`). `useRef` holds a mutable value that persists across renders *without* triggering a re-render. This allows the 3D engine to run smoothly outside of React's lifecycle.

## 2. Integration of External CDNs
React relies on NPM packages. However, 3Dmol.js is loaded globally via a CDN script in `index.html`.
*   **The TypeScript Challenge:** TypeScript will throw an error if you try to use `window.$3Dmol` because it doesn't know what `$3Dmol` is.
*   **The Solution:** We used a global declaration block:
    ```typescript
    declare global {
      interface Window {
        $3Dmol: any;
      }
    }
    ```
    This tells the TypeScript compiler: *"Trust me, by the time this code runs in the browser, a global object named `$3Dmol` will exist on the `window`."*

## 3. Asynchronous PDB Fetching
*   When the component mounts, `window.$3Dmol.download('pdb:6VXX', ...)` is called.
*   This makes an asynchronous network request to the official RCSB Protein Data Bank to download the `.pdb` (Protein Data Bank) text file for the COVID-19 spike protein.
*   A callback function ensures that we only attempt to color and highlight the amino acid (`viewer.setStyle()`) *after* the massive file has finished downloading and rendering.

## 4. Dynamic Styling Logic (Steric Clash)
The mathematical scale of the mutation is handled via raw JavaScript math inside the `useEffect`:
```javascript
// Base radius is 2.0
// If delta_weight is 50, radius becomes 2.0 + (50/25) = 4.0 (Double the size!)
mutantRadius = 2.0 + (result.delta_weight / 25);

// Clamp the value to prevent the sphere from taking over the whole screen
mutantRadius = Math.max(1.0, Math.min(mutantRadius, 5.0));
```
This clamp (`Math.max / Math.min`) is a crucial piece of UI/UX defensive programming. Without it, a massive delta weight outlier could render a sphere so large it blocks the camera.
