# Interview Prep: Backend Code & Function Explanations

When an interviewer asks you to walk through the backend codebase and explain your architecture, refer to this guide. It breaks down exactly what every major function in the Python codebase does, focusing on the "Why" and "How" (which is what interviewers care about).

## File 1: `ml_pipeline.py` (The AI Engine)
This file handles the heavy lifting: ingesting the raw CSV, performing feature engineering, and training the model.

### 1. `get_aa_features(aa)`
*   **What it does:** Takes a single amino acid letter (like 'A' for Alanine) and returns its chemical properties (Hydrophobicity Index and Molecular Weight).
*   **Interview explanation:** *"Machine learning models cannot process raw categorical letters efficiently. I built this mapping function to convert amino acid letters into continuous numerical features—specifically their chemical weight and hydrophobicity. This allows the Random Forest to find mathematical patterns in the biology."*

### 2. `preprocess_data(df)`
*   **What it does:** Cleans the data and calculates the "Delta" (change) in properties between the original amino acid and the mutated one.
*   **Interview explanation:** *"This is the core feature engineering function. Instead of just giving the model the raw properties, I calculated the `delta_hydro` and `delta_weight`. The hypothesis here is that a drastic change in the physical properties of the protein structure is what causes a shift in evolutionary fitness. This drastically improved model performance."*

### 3. `train_and_save_model(data_path)`
*   **What it does:** Feeds the engineered features into a `RandomForestRegressor`, trains it to predict the `delta_fitness` score, and saves the trained model as a `.joblib` file so the web server can use it instantly without retraining.
*   **Interview explanation:** *"I chose a Random Forest Regressor because tree-based models capture non-linear relationships very well, which is common in biology. It also provides 'Feature Importance' out of the box, which I used to implement the Explainable AI (XAI) aspect of the project."*

---

## File 2: `main.py` (The FastAPI Server)
This file is the bridge between the AI model and the React frontend dashboard.

### 1. `load_model()` (Startup Event)
*   **What it does:** Runs automatically when the server starts up. It loads the pre-trained `model.joblib` file into system memory.
*   **Interview explanation:** *"To ensure the API is highly performant and production-ready, I load the model into memory during the server startup phase. This prevents the API from having to load the heavy model file from disk on every single user request, drastically reducing latency."*

### 2. `predict_mutation_risk(request: MutationRequest)`
*   **What it does:** The main API endpoint (`/api/predict`). It receives a mutation request from the frontend, dynamically runs the same feature engineering we used in training, feeds it to the loaded AI model, and returns a Risk Classification (High/Moderate/Low) along with an explanation.
*   **Interview explanation:** *"This is the core prediction endpoint. It enforces strict typing using Pydantic models. When it receives a sequence, it runs real-time feature engineering, generates a prediction, and returns a structured JSON payload. I also included a dynamic `xai_explanation` string in the response so the frontend can show the user exactly why the model made that decision based on the chemical property shifts."*
