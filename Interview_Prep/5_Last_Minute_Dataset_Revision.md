# Last Minute Revision: Dataset & Features

*(Quick cheat sheet to read in the waiting room before your interview).*

## 1. The Dataset in 3 Sentences
"I used a viral mutation dataset with **122,451 records**. My goal was to predict the **delta_fitness** (a continuous float representing evolutionary advantage) using a **Random Forest Regressor**. Because ML models can't read alphabetical amino acids, I engineered features by converting the letters into **Hydrophobicity** and **Molecular Weight** numbers, and calculated the mathematical difference (`delta`) between the original and mutated virus."

## 2. Core Features (The "X" variables)
*   **`aa_site`:** Integer. Where the mutation happened.
*   **`founder_hydro` / `mutant_hydro`:** Floats. How much the amino acid repels water. Dictates 3D protein folding.
*   **`founder_weight` / `mutant_weight`:** Floats. The physical size/mass of the molecule.
*   **`delta_hydro` / `delta_weight`:** Floats. *Engineered Features.* The mathematical change (Mutant minus Founder). This is the most important signal for the AI.

## 3. The Target Variable (The "y" variable)
*   **Name:** `delta_fitness`
*   **Type:** Continuous Float (Regression Problem).
*   **Meaning:** `> 0` means the virus got stronger/more infectious. `< 0` means the virus got weaker/died.

## 4. Preprocessing Steps to Memorize
1.  **Drop NA:** `df.dropna()` to remove incomplete rows. Imputing (filling in) fake chemical data would ruin the science.
2.  **Mapping:** Used a Python Dictionary (Hash Map, O(1) time complexity) to translate letters ('A') to numbers (`[1.8, 89.1]`).
3.  **Data Leakage Prevention:** Ignored columns like `expected_count` so the model learns *biology/chemistry*, not lab statistics.
4.  **Train/Test Split:** 80% data to train, 20% kept hidden to test real-world accuracy and prevent overfitting.

## 5. Walkthrough of a Single Prediction
1.  **Input:** User enters: `Site: 11`, `Original: A`, `Mutant: D`.
2.  **Translate:** Backend converts 'A' to weight `89.1` and 'D' to weight `133.1`.
3.  **Calculate:** Backend calculates `delta_weight` as `+44.0`.
4.  **AI Brain:** The array `[11, 1.8, 89.1, -3.5, 133.1, -5.3, 44.0]` goes into the Random Forest.
5.  **Output:** Forest predicts `-4.5` (a massive negative number). 
6.  **Interpretation:** The backend reads `-4.5`, classifies it as "Low Risk", and explains to the user: "The mutation increased weight by 44.0, causing steric clash and destroying the virus."

## 6. Interview Memory Tricks
*   **Why Random Forest?** "Because it handles tabular numbers perfectly, prevents overfitting via ensembles, and gives me feature importance."
*   **What is Feature Engineering?** "Translating human letters into math so the AI doesn't crash."
*   **False Positive vs False Negative:** "False Positive = Panicking over a safe virus. False Negative = Ignoring a deadly virus (much worse)."
