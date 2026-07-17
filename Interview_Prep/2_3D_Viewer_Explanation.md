# Explaining the 3D Viewer in an Interview

*(Use this script when presenting your screen or explaining the UI to an interviewer).*

## The Presentation Pitch
"To make the AI predictions truly understandable for healthcare professionals, I built an interactive, side-by-side 3D WebGL viewer into the frontend. 

On the left side, we have the original, wild-type SARS-CoV-2 spike protein. The specific amino acid site that the user wants to mutate is highlighted in cyan.

On the right side, we have the simulated mutated region. Because it is computationally impossible to physically refold an entire protein in real-time in a web browser without a supercomputer, I implemented a clever data-driven visual simulation. 

My FastAPI backend explicitly passes the AI's calculated `delta_weight` down to this React component. The component uses that exact weight difference to mathematically scale the radius of the red highlighted sphere in the 3D space. 

*(Demonstrate a heavy mutation like Glycine to Tryptophan)*

As you can see, because the new amino acid is significantly heavier, the red sphere bulges massively outward. This provides researchers with an immediate visual understanding of **Steric Clash**—meaning the new molecule is too big for the space it occupies, which physically disrupts the protein's fold and drastically alters the virus's evolutionary fitness. It transforms a black-box AI number into an intuitive biological visual."

## Handling the "Is that the real mutated shape?" Trap
**Interviewer:** *"So, the right viewer shows exactly what the new mutated virus looks like in 3D?"*

**Your Answer:** *"No, and that is a very important distinction. Generating a true, physically accurate 3D model of a novel mutation requires complex Deep Learning models like AlphaFold and hours of computational energy minimization. What I have built is a **visual data simulation** overlaid on the original crystal structure. It highlights the location and mathematically scales the volume to represent the chemical shock (the delta weight) at that specific coordinate. It provides spatial context without pretending to be a perfectly solved X-ray crystallography structure."*
