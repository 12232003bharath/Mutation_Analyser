# Technical Deep Dive: Viral Mutation Analyzer

## 1. Algorithms & Machine Learning Models Used

### **Random Forest Regressor**
*   **What is it?** Random Forest is an ensemble learning method. It builds multiple Decision Trees during training and merges them together to get a more accurate and stable prediction.
*   **Why this method was chosen:**
    *   *Non-linear relationships:* The relationship between amino acid chemical properties and evolutionary fitness is highly complex and non-linear. Linear Regression would fail here.
    *   *Robust to Overfitting:* By averaging multiple trees, Random Forest prevents the overfitting that often occurs with a single Decision Tree.
    *   *Feature Importance:* It inherently calculates which features (e.g., molecular weight vs. hydrophobicity) are most important for the prediction, which aids in Explainable AI (XAI).
*   **Alternatives Considered:** 
    *   *Linear Regression:* Too simple, cannot capture complex patterns.
    *   *Support Vector Machines (SVR):* Slower to train on larger datasets and harder to extract direct feature importance.
    *   *Neural Networks:* Would require significantly more data and compute power to outperform a tuned Random Forest on this specific tabular data.
*   **Advantages:** High accuracy, handles tabular data exceptionally well, provides feature importance, robust to outliers.
*   **Disadvantages:** It is a "black box" compared to linear models (though feature importance helps), and it cannot extrapolate predictions beyond the range of the training data.

## 2. Data Preprocessing
*   **Handling Missing Values:** The dataset was first scrubbed for missing values. Rows missing critical information (`delta_fitness`, `clade_founder_aa`, `mutant_aa`, `aa_site`) were dropped using Pandas `dropna()`. Incomplete data would severely skew the model.
*   **Data Types:** Ensured that amino acid representations were strings and target variables were floats.

## 3. Feature Extraction & Engineering
*This is the most critical technical step of the project.*
*   Machine learning models cannot process letters (like 'A' for Alanine or 'V' for Valine). They need numbers.
*   **Mapping:** I created a dictionary mapping every amino acid to two critical chemical properties:
    1.  **Hydrophobicity Index:** How much the amino acid repels water (crucial for protein folding).
    2.  **Molecular Weight:** The physical size of the molecule.
*   **New Features Generated:**
    *   `founder_hydro` & `founder_weight` (Properties of original AA)
    *   `mutant_hydro` & `mutant_weight` (Properties of new AA)
    *   `delta_hydro` & `delta_weight` (The mathematical difference between the two).
*   **Why?** The *change* in properties (`delta`) is often a stronger indicator of fitness impact than the absolute values themselves.

## 4. Feature Selection
*   The final features selected for the model input `X` were:
    `['aa_site', 'founder_hydro', 'founder_weight', 'mutant_hydro', 'mutant_weight', 'delta_hydro', 'delta_weight']`
*   The target variable `y` was `delta_fitness`.

## 5. Model Training & Testing
*   **Train-Test Split:** The data was split using Scikit-Learn's `train_test_split`.
    *   **80% Training Data:** Used to build the trees and let the model learn the patterns.
    *   **20% Testing Data:** Kept hidden from the model during training to evaluate its real-world performance on unseen data.
*   **Random State:** Set to `42` to ensure reproducibility (the split is exactly the same every time the code runs).
*   **Hyperparameters:** Used `n_estimators=50` (50 decision trees in the forest) and `n_jobs=-1` (utilized all available CPU cores to speed up training).
*   **Production Retraining:** After evaluating on the 80/20 split, the final production model (`model.joblib`) was retrained on **100% of the data** to give the API the maximum possible knowledge base.

## 6. Evaluation Metrics
I evaluated the model using regression metrics (since `delta_fitness` is a continuous number, not a class).

1.  **Mean Squared Error (MSE):** Measures the average of the squares of the errors. It penalizes large errors heavily. (Lower is better).
2.  **Root Mean Squared Error (RMSE):** The square root of MSE. This is highly useful because it is in the exact same unit as the target variable (`delta_fitness`), making it easy to interpret. (Lower is better).
3.  **Mean Absolute Error (MAE):** The average of the absolute differences between predictions and actual values. It gives a linear idea of the error magnitude. (Lower is better).
4.  **R-squared (R2) Score:** Represents the proportion of variance in the target variable that is explained by the features. 
    *   *Value near 1.0:* Model perfectly explains the data.
    *   *Value near 0.0:* Model acts like a random guesser.

## 7. Deployment Pipeline (Backend)
*   **Framework:** FastAPI (Python).
*   **State Management:** The model (`model.joblib`) is loaded into memory exactly *once* during the server startup (`@app.on_event("startup")`). This prevents the massive overhead of loading a heavy file from the hard drive for every single API request.
*   **Data Validation:** Used **Pydantic** (`BaseModel`). The `MutationRequest` class strictly enforces that `aa_site` must be an integer and the AAs must be strings. If the frontend sends bad data, FastAPI automatically returns a clean HTTP 422 error without crashing the server.
*   **CORS:** Configured `CORSMiddleware` to allow the React frontend to communicate with the FastAPI backend across different local ports (e.g., port 3000 talking to port 8000).
