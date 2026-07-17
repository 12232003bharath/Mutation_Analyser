# Interview Prep: 3D Protein WebGL Rendering

If the interviewer is impressed by the 3D WebGL protein visualization, here is how you explain the technical implementation and the architectural decisions behind it.

## The Challenge
*   **Interview explanation:** *"Standard dashboards only display 2D charts and numbers. To make this application truly cutting-edge for bioinformatics, I needed a way to visually map the mutation to its exact physical location on the SARS-CoV-2 Spike protein. Rendering 3D molecular structures natively in the browser is computationally expensive and complex."*

## The Solution: `3Dmol.js` & React Integration
*   **Interview explanation:** *"I researched several WebGL wrappers and chose **3Dmol.js** because of its high performance and native integration with the global Protein Data Bank (PDB). Instead of manually hosting gigabytes of molecular data, my `ProteinViewer` component dynamically fetches the wild-type COVID-19 Spike Protein (PDB ID: 6VXX) via API."*

## Component Architecture (`ProteinViewer.tsx`)
### 1. The Canvas Initialization
*   **Interview explanation:** *"I used React's `useRef` hook to bind the 3Dmol instance to a specific DOM element. This prevents React's virtual DOM re-renders from destroying and recreating the heavy WebGL canvas, ensuring smooth performance."*

### 2. Dynamic Highlighting (The `useEffect` Hook)
*   **Interview explanation:** *"I wrote a `useEffect` hook that listens to the user's `aa_site` input from the global state. Whenever the user types a new mutation position, the hook triggers a method that resets the protein's color map and mathematically isolates the exact amino acid residue on the 3D chain. It then applies a bright red glowing sphere styling to that specific node and smoothly pans the camera to focus on the mutation."*

### 3. Why this matters?
*   **Interview explanation:** *"This isn't just eye candy. In computational biology, the physical location of a mutation is critical. A mutation on the surface (like the Receptor Binding Domain) is much more dangerous than one buried inside the protein structure. By providing this 3D visualization alongside the AI risk score, scientists can visually confirm the structural threat."*
