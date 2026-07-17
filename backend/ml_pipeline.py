import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error, r2_score, mean_absolute_error
import joblib
import os
import json

# Simplified Amino Acid Properties for feature engineering
# [Hydrophobicity Index, Molecular Weight]
AA_PROPERTIES = {
    'A': [1.8, 89.1], 'R': [-4.5, 174.2], 'N': [-3.5, 132.1], 'D': [-3.5, 133.1],
    'C': [2.5, 121.2], 'Q': [-3.5, 146.2], 'E': [-3.5, 147.1], 'G': [-0.4, 75.1],
    'H': [-3.2, 155.2], 'I': [4.5, 131.2], 'L': [3.8, 131.2], 'K': [-3.9, 146.2],
    'M': [1.9, 149.2], 'F': [2.8, 165.2], 'P': [-1.6, 115.1], 'S': [-0.8, 105.1],
    'T': [-0.7, 119.1], 'W': [-0.9, 204.2], 'Y': [-1.3, 181.2], 'V': [4.2, 117.1],
    '*': [0.0, 0.0]
}

def get_aa_features(aa):
    """Retrieves chemical properties for a given amino acid letter."""
    return AA_PROPERTIES.get(aa, [0.0, 0.0])

def preprocess_data(df):
    """
    Cleans data and engineers mathematical features from amino acids so the ML model can understand them.
    """
    # Drop rows missing critical information
    df = df.dropna(subset=['delta_fitness', 'clade_founder_aa', 'mutant_aa', 'aa_site'])
    
    # Feature Engineering
    # 1. Founder (Original) AA properties
    founder_props = df['clade_founder_aa'].apply(get_aa_features).tolist()
    df['founder_hydro'] = [x[0] for x in founder_props]
    df['founder_weight'] = [x[1] for x in founder_props]
    
    # 2. Mutant AA properties
    mutant_props = df['mutant_aa'].apply(get_aa_features).tolist()
    df['mutant_hydro'] = [x[0] for x in mutant_props]
    df['mutant_weight'] = [x[1] for x in mutant_props]
    
    # 3. Change (Delta) in properties
    df['delta_hydro'] = df['mutant_hydro'] - df['founder_hydro']
    df['delta_weight'] = df['mutant_weight'] - df['founder_weight']
    
    # Target Variable
    y = df['delta_fitness']
    
    # Input Features for the Model
    X = df[['aa_site', 'founder_hydro', 'founder_weight', 'mutant_hydro', 'mutant_weight', 'delta_hydro', 'delta_weight']]
    
    return X, y

def train_and_save_model(data_path, model_path="model.joblib"):
    """
    Trains the RandomForest model to predict delta_fitness, evaluates its performance, and saves it to disk.
    """
    print("Loading dataset...")
    df = pd.read_csv(data_path)
    
    print("Engineering features...")
    X, y = preprocess_data(df)
    
    # --- NEW: Data Splitting ---
    print("Splitting data into Training (80%) and Testing (20%) sets...")
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    print("Training Random Forest AI Model for Evaluation...")
    eval_model = RandomForestRegressor(n_estimators=50, random_state=42, n_jobs=-1)
    eval_model.fit(X_train, y_train)
    
    # --- NEW: Model Evaluation ---
    print("\n" + "="*35)
    print("   MODEL PERFORMANCE METRICS")
    print("="*35)
    predictions = eval_model.predict(X_test)
    mse = mean_squared_error(y_test, predictions)
    rmse = np.sqrt(mse)
    mae = mean_absolute_error(y_test, predictions)
    r2 = r2_score(y_test, predictions)
    
    metrics = {
        "mse": round(float(mse), 4),
        "rmse": round(float(rmse), 4),
        "mae": round(float(mae), 4),
        "r2": round(float(r2), 4)
    }
    
    print(f"Mean Squared Error (MSE): {metrics['mse']} (Lower is better)")
    print(f"Root Mean Squared Error (RMSE): {metrics['rmse']} (Lower is better)")
    print(f"Mean Absolute Error (MAE): {metrics['mae']} (Lower is better)")
    print(f"R-squared (R2) Score: {metrics['r2']} (Closer to 1.0 is better)")
    print("="*35 + "\n")
    
    print("Saving metrics to metrics.json...")
    with open("metrics.json", "w") as f:
        json.dump(metrics, f, indent=4)

    
    # Retrain on full dataset for the actual production API
    print("Retraining final production model on 100% of the data...")
    final_model = RandomForestRegressor(n_estimators=50, random_state=42, n_jobs=-1)
    final_model.fit(X, y)
    
    print(f"Saving final model to {model_path}...")
    joblib.dump(final_model, model_path)
    
    # Extract feature importance for Explainable AI (XAI)
    importance = dict(zip(X.columns, final_model.feature_importances_))
    print("Feature Importances extracted for XAI.")
    return importance

if __name__ == "__main__":
    dataset_path = "../dataset/aamut_fitness_all.csv"
    train_and_save_model(dataset_path)
