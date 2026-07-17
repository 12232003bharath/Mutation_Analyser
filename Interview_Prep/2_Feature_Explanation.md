# Feature Analysis: Viral Mutation Dataset

## Summary of All Model Input Features
| Feature Name | Type | Meaning | Requires Preprocessing? |
| :--- | :--- | :--- | :--- |
| `aa_site` | Integer | The position of the mutation in the protein | No |
| `founder_hydro` | Float | Hydrophobicity of original amino acid | Yes (Mapped from string) |
| `founder_weight`| Float | Molecular weight of original amino acid | Yes (Mapped from string) |
| `mutant_hydro` | Float | Hydrophobicity of new amino acid | Yes (Mapped from string) |
| `mutant_weight` | Float | Molecular weight of new amino acid | Yes (Mapped from string) |
| `delta_hydro` | Float | Change in hydrophobicity (Mutant - Founder) | Yes (Calculated) |
| `delta_weight` | Float | Change in molecular weight (Mutant - Founder)| Yes (Calculated) |

---

## Detailed Feature Explanations

### 1. `aa_site` (Amino Acid Site)
*   **Meaning:** The numerical position/index along the protein sequence where the mutation occurred (e.g., position 124).
*   **Data Type:** Integer.
*   **Why it's important:** Some regions of a virus are highly conserved (they don't mutate often because any change destroys the virus). Other regions mutate freely. The model uses the site to learn *where* dangerous mutations tend to cluster.

### 2. `founder_hydro` & `mutant_hydro`
*   **Meaning:** The Hydrophobicity Index (how much the molecule repels water). `founder` refers to the original virus, `mutant` refers to the new variant.
*   **Data Type:** Float.
*   **Units:** Dimensionless index (e.g., 4.5 for Isoleucine, -4.5 for Arginine).
*   **Preprocessing Required:** Yes. The raw data provides a string (e.g., 'A'). We use a dictionary lookup to encode this string into a continuous float value.
*   **Why it's important:** Proteins fold into 3D shapes based on water repulsion. Changing a water-loving amino acid to a water-hating one can completely break the protein's shape, drastically altering fitness.

### 3. `founder_weight` & `mutant_weight`
*   **Meaning:** The Molecular Weight (physical size/mass) of the amino acids.
*   **Data Type:** Float.
*   **Units:** Daltons (Da) / Grams per mole (g/mol).
*   **Preprocessing Required:** Yes. Mapped from the raw alphabetical string.
*   **Why it's important:** If a small amino acid mutates into a massive one, it creates "steric clash" (physical crowding). It’s like trying to fit a truck into a compact parking space—it disrupts the virus's structure.

### 4. `delta_hydro` & `delta_weight`
*   **Meaning:** The mathematical difference between the mutant and the founder properties (`Mutant - Founder`).
*   **Data Type:** Float.
*   **Preprocessing Required:** Yes. These are **Engineered Features** calculated during the pipeline.
*   **Why it's important:** In Machine Learning, the *magnitude of change* is often more predictive than the absolute values. A delta of +50 weight indicates a massive structural shock to the virus, which the Random Forest easily detects as a strong signal.

## Target Variable: `delta_fitness`
*   **What is it?** The calculated evolutionary advantage or disadvantage the mutation provides to the virus.
*   **Data Type:** Float (Continuous).
*   **How it influences the project:** This is the ground truth label `y` that the Random Forest model is attempting to predict. Because it is a continuous number, we use Regression (Random Forest Regressor) rather than Classification.
