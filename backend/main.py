from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import joblib
import os
import json
import pandas as pd
from fastapi.middleware.cors import CORSMiddleware
from ml_pipeline import get_aa_features

app = FastAPI(title="Viral Mutation Analyzer API")

# Allow Frontend to communicate with Backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

MODEL_PATH = "model.joblib"
model = None

# Defines the structure of the data the frontend will send us
class MutationRequest(BaseModel):
    aa_site: int
    clade_founder_aa: str
    mutant_aa: str

@app.on_event("startup")
def load_model():
    """Loads the trained AI model into memory when the server starts."""
    global model
    if os.path.exists(MODEL_PATH):
        model = joblib.load(MODEL_PATH)
        print("AI Model loaded successfully.")
    else:
        print("Warning: Model not found. Run ml_pipeline.py first.")

@app.post("/api/predict")
def predict_mutation_risk(request: MutationRequest):
    """
    Receives a hypothetical mutation from the frontend, engineers the features, 
    and asks the AI model to predict its evolutionary fitness (risk).
    """
    if model is None:
        raise HTTPException(status_code=500, detail="Model not loaded on the server.")
    
    # 1. Convert the letters into chemical properties (Feature Engineering)
    founder_hydro, founder_weight = get_aa_features(request.clade_founder_aa.upper())
    mutant_hydro, mutant_weight = get_aa_features(request.mutant_aa.upper())
    
    delta_hydro = mutant_hydro - founder_hydro
    delta_weight = mutant_weight - founder_weight
    
    # 2. Format it exactly how the model was trained
    features = pd.DataFrame([{
        'aa_site': request.aa_site,
        'founder_hydro': founder_hydro,
        'founder_weight': founder_weight,
        'mutant_hydro': mutant_hydro,
        'mutant_weight': mutant_weight,
        'delta_hydro': delta_hydro,
        'delta_weight': delta_weight
    }])
    
    # 3. Make the Prediction
    prediction = model.predict(features)[0]
    
    # 4. Classify the risk based on the prediction
    if prediction > 0.5:
        risk_level = "High"
    elif prediction > 0.0:
        risk_level = "Moderate"
    else:
        risk_level = "Low"
        
    # Explainable AI (XAI) snippet
    explanation = f"Mutation changed molecular weight by {round(delta_weight, 1)} and hydrophobicity by {round(delta_hydro, 1)}."
    
    return {
        "predicted_delta_fitness": round(float(prediction), 4),
        "risk_classification": risk_level,
        "xai_explanation": explanation,
        "delta_weight": round(delta_weight, 4),
        "delta_hydro": round(delta_hydro, 4)
    }

@app.get("/api/metrics")
def get_metrics():
    """Returns the model evaluation metrics from training."""
    if os.path.exists("metrics.json"):
        with open("metrics.json", "r") as f:
            return json.load(f)
    return {"error": "Metrics not found. Please run ml_pipeline.py first."}

@app.get("/api/health")
def health_check():
    """Simple endpoint to verify the server is running."""
    return {"status": "Active", "model_loaded": model is not None}
