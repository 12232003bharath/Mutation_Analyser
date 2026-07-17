# Project Cheat Sheet & Diagram Explanations

*(Print this 2-page sheet and review it 1 hour before the interview.)*

## 1. Quick Facts & Keywords
*   **Project Name:** Viral Mutation Analyzer
*   **Domain:** Healthcare AI / Bioinformatics
*   **Core Task:** Regression (predicting a continuous value: `delta_fitness`)
*   **Algorithm:** Random Forest Regressor
*   **Backend:** FastAPI (Python), Pydantic (Validation), Uvicorn (Server)
*   **Frontend:** React, TypeScript, Axios (for API calls)
*   **Data Processing:** Pandas, NumPy, Scikit-Learn
*   **Feature Engineering Magic:** Amino Acid (String) ➔ Hydrophobicity & Molecular Weight (Floats) ➔ Delta Calculation (Mutant - Original).

## 2. Important Definitions
*   **Delta Fitness (`delta_fitness`):** The change in how well a virus survives/replicates due to a mutation. Positive = more dangerous, Negative = less dangerous.
*   **Random Forest:** An ensemble machine learning model that averages the predictions of multiple decision trees to improve accuracy and prevent overfitting.
*   **Explainable AI (XAI):** The process of allowing users to understand and trust the results of machine learning algorithms (e.g., showing *why* a mutation is risky based on weight/hydrophobicity changes).
*   **CORS (Cross-Origin Resource Sharing):** A security feature in browsers that prevents a website on one domain/port from making requests to a different domain/port. We bypass it in FastAPI to allow React to connect.

## 3. Evaluation Formulas (Regression Metrics)
*   **MSE (Mean Squared Error):** Average of the squared differences between predicted and actual values. (Penalizes big mistakes).
*   **RMSE (Root Mean Squared Error):** $\sqrt{MSE}$. Same unit as the target variable. Easy to explain to business users.
*   **MAE (Mean Absolute Error):** Average of the absolute differences.
*   **R-Squared ($R^2$):** Statistical measure of how close the data are to the fitted regression line. 1.0 is perfect.

## 4. Diagram Explanations (Verbal)

### **A. Architecture Diagram Explanation**
"My architecture is a 3-tier structure. The top tier is the **Presentation Layer** built with React, which captures user inputs. The middle tier is the **Application Layer** running FastAPI on a Uvicorn server, which handles routing, data validation via Pydantic, and API responses. The bottom tier is the **Data/ML Layer**, which consists of a pre-trained Random Forest `.joblib` model loaded in RAM that processes engineered features to return a prediction."

### **B. Data Flow Diagram Explanation**
"Data starts as raw biological letters entered by the user. It flows as a JSON POST request to the backend. The backend maps these letters to numerical chemical properties using a Hash Map, calculates the mathematical difference, and passes a 1D array to the `.predict()` function of the ML model. The resulting float value is evaluated through a simple `if/else` logic block to classify the risk (High/Moderate/Low), which flows back to the frontend."

### **C. ML Training Pipeline Diagram Explanation**
"The training pipeline is separate from the web server. It ingests a CSV, drops null values using Pandas, extracts numerical features, and splits the data 80/20. The 80% trains a Scikit-Learn Random Forest. We evaluate on the 20%, log the metrics to a JSON file, and finally retrain the model on 100% of the data to maximize its knowledge base before serializing it into a `.joblib` file for production."
