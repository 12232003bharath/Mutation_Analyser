# 3D Viewer Integration Q&A Bank

## React & Architecture

**Q1: How did you implement 3D rendering in your React application?**
**Answer:** I used a bioinformatics-specific WebGL library called `3Dmol.js`. To integrate it safely with React without causing rendering loops, I used the `useRef` hook to manage the DOM container and the WebGL instance outside of React's standard state lifecycle.

**Q2: Why use `useRef` instead of `useState` for the 3D viewer?**
**Answer:** `useState` triggers a component re-render every time it changes. A 3D viewer has its own internal render loop running at 60 frames per second. If I put the viewer instance in `useState`, React would constantly destroy and recreate the canvas, tanking performance. `useRef` holds a persistent reference to the WebGL canvas across renders.

**Q3: How does the frontend get the data to know how big to make the mutated sphere?**
**Answer:** I updated the FastAPI backend to explicitly return the `delta_weight` of the mutation in the JSON response. My React frontend reads this value, scales it down using math, and uses it to dynamically set the radius of the sphere in the right-hand viewer.

## Biological Logic

**Q4: Is your application showing the true 3D structure of the mutated virus?**
**Answer:** No. True protein folding prediction requires massive Deep Learning networks like AlphaFold. My application fetches the official PDB structure of the *original* wild-type virus and acts as a **visual data simulator**. It highlights the mutation site and mathematically scales its volume to represent the chemical shock (the delta weight) at that specific spatial coordinate. 

**Q5: What is "Steric Clash" and how does your UI show it?**
**Answer:** Steric clash occurs when an amino acid mutates into something physically too large for the space it occupies, forcing the protein to bend or break. My UI simulates this by turning the mutation site red and dynamically bulging the sphere outward if the `delta_weight` is heavily positive. 

## Advanced / Cross Questions

**Q6: What happens if the backend calculates a massive delta weight, like +500? Won't your red sphere cover the entire protein?**
**Answer:** I anticipated this UI issue. I implemented a clamping function using `Math.max()` and `Math.min()`. The sphere's radius is allowed to scale based on weight, but it is strictly capped between a minimum of 1.0 and a maximum of 5.0 to ensure the UI remains usable regardless of the data anomaly.

**Q7: How did you handle TypeScript errors when using a global CDN script like 3Dmol.js?**
**Answer:** Because 3Dmol.js isn't an NPM package with built-in types, TypeScript threw a `Property '$3Dmol' does not exist on type 'Window'` error. I fixed this by writing a `declare global { interface Window { $3Dmol: any; } }` block to explicitly tell the compiler the object exists at runtime.
