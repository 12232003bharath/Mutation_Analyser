# Dataset Analysis: Viral Mutation Fitness Dataset

## 1. What is this dataset?
This dataset contains genomic data detailing various amino acid mutations across viral proteins (like the 'E' gene in coronaviruses). It tracks the original amino acid, the mutated amino acid, its position, and ultimately the resulting change in the virus's evolutionary fitness.

## 2. Why was this dataset selected?
It was chosen because viral mutations are a high-stakes, real-world problem. Unlike basic datasets (like the Titanic or Housing Prices), this dataset bridges bioinformatics and machine learning, proving the ability to handle complex, domain-specific continuous data.

## 3. Dataset Summary
| Metric | Value |
| :--- | :--- |
| **Total Records (Rows)** | 122,451 |
| **Total Features (Columns)** | 12 (Raw) -> 7 (Engineered for ML) |
| **Target Variable** | `delta_fitness` (Regression) |
| **Data Types** | Strings (Amino Acids), Integers (Sites), Floats (Fitness) |
| **Missing Values** | Handled dynamically (rows with missing critical data are dropped) |

## 4. Target Variable Analysis
*   **What is being predicted?** The `delta_fitness` of a mutation.
*   **Is it Classification or Regression?** This is a **Regression** problem because the target variable is a continuous numerical float, not a discrete category.
*   **Real-World Meaning:**
    *   `delta_fitness = 0`: The mutation had no effect. It is neutral.
    *   `delta_fitness > 0` (Positive): The mutation made the virus "fitter" (e.g., more contagious or better at evading the immune system). High Risk.
    *   `delta_fitness < 0` (Negative): The mutation damaged the virus, making it weaker or non-viable. Low Risk.

## 5. Data Quality
*   **Advantages:**
    *   **Large Scale:** With over 122,000 records, there is ample data to train a robust Random Forest model without severe overfitting.
    *   **Continuous Target:** Provides nuanced, precise predictions rather than a simple binary "yes/no".
*   **Limitations:**
    *   **Tabular Nature:** The dataset lacks 3D spatial context. It knows the mutation happened at position 124, but it doesn't know if position 124 is buried deep inside the protein or exposed on the surface (which drastically affects real-world impact).
    *   **Domain Knowledge Required:** Requires external feature engineering (like knowing the molecular weight of Alanine) to make the data usable for ML.

## 6. Preprocessing Overview
1.  **Missing Value Handling:** We used `df.dropna(subset=['delta_fitness', 'clade_founder_aa', 'mutant_aa', 'aa_site'])`. This ensures the model isn't trained on incomplete rows, which would introduce bias or cause errors.
2.  **Data Cleaning:** Removing any records where the mutation data is corrupted.
3.  **Feature Selection:** We intentionally ignored columns like `gene`, `expected_count`, and `actual_count` because the goal is to predict fitness based *purely* on the chemical nature of the mutation itself, making the model generalizable.
