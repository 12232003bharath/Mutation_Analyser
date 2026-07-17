# Prediction Workflow & Logic

## 1. The End-to-End Prediction Pipeline
*(How to explain the process from raw data to final output)*

1.  **Input Data:** The user (or dataset) provides raw data: `aa_site=124`, `founder_aa='A'`, `mutant_aa='V'`.
2.  **Preprocessing & Feature Engineering:** 
    *   The model rejects letters.
    *   A dictionary maps 'A' to `[1.8, 89.1]` (hydrophobicity and weight) and 'V' to `[4.2, 117.1]`.
    *   The `delta` (change) is calculated. Weight changed by `+28.0`.
3.  **Model Input:** A perfectly formatted numerical array is created: `[124, 1.8, 89.1, 4.2, 117.1, 2.4, 28.0]`.
4.  **Prediction Logic (Random Forest):** 
    *   The array is passed into 50 separate Decision Trees.
    *   *Mathematical Intuition:* Tree 1 looks at `delta_weight`. It asks: "Is delta_weight > 20?" Yes. "Is aa_site < 200?" Yes. Tree 1 outputs a fitness of `0.8`.
    *   Tree 2 looks at `mutant_hydro`. It asks: "Is mutant_hydro > 3.0?" Yes. It outputs `0.7`.
    *   The Random Forest averages all 50 trees. `(0.8 + 0.7 + ... ) / 50 = 0.75`.
5.  **Output & Interpretation:** The model outputs a `delta_fitness` of `0.75`. The backend logic interprets this positive number as **"High Risk"**.

## 2. Feature Importance
*   **What contributes most?** In biochemical datasets, `delta_hydro` and `delta_weight` almost always contribute the most because the *shock of the change* breaks the protein fold.
*   **How is it calculated?** Random Forest calculates Gini impurity or Variance reduction. Every time a feature (like `delta_weight`) is used to split a node in a decision tree, the model tracks how much that split improved the prediction. Features that drastically reduce errors get a higher "Importance Score".

## 3. Understanding Prediction Meanings (Real-World Examples)

### What does the numerical prediction mean?
Because this is a **Regression** model, the output is a continuous number (`delta_fitness`).
*   **Prediction: `0.0` (Neutral):** The mutation happened, but the new amino acid is chemically identical to the old one. The virus behaves exactly as it did before.
*   **Prediction: `+1.5` (High Risk):** The mutation makes the virus highly stable or better at binding to human cells. It will likely spread rapidly in the population.
*   **Prediction: `-2.0` (Low Risk):** The mutation destroyed the virus's spike protein. The virus is biologically dead or highly disabled.

### Interview Concepts
*   **Correct Prediction:** Model predicts `-1.0`. Real world lab confirms virus died.
*   **Wrong Prediction (False Negative Context):** Model predicts `-2.0` (Safe), but in reality, the mutation made the virus highly infectious (`+1.0`). *This is dangerous in healthcare.*
*   **Wrong Prediction (False Positive Context):** Model predicts `+2.0` (High Risk), causing a global panic, but lab tests show the virus is actually harmless (`0.0`). *This wastes resources but is safer than a false negative.*
