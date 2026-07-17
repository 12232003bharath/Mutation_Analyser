# Viral Mutation Analyzer

The **Viral Mutation Analyzer** is a full-stack web application designed to predict the evolutionary fitness of viral mutations using Machine Learning. It processes amino acid substitutions and leverages a Random Forest predictive pipeline to evaluate the risk associated with specific mutations.

## Features

- **Predictive Analytics**: Evaluates mutation risk based on molecular weight and hydrophobicity changes.
- **Explainable AI (XAI)**: Provides clear explanations of the factors driving the mutation risk prediction.
- **Interactive UI**: A modern React-based frontend dashboard for submitting hypothetical mutations and viewing risk assessments.
- **RESTful API**: Fast and scalable backend powered by FastAPI for processing mutation data and serving ML predictions.

## Tech Stack

- **Frontend**: React, Vite, TypeScript, TailwindCSS, Recharts, Lucide React
- **Backend**: Python, FastAPI, Pandas, Scikit-Learn (Random Forest), Joblib
- **Machine Learning**: Pre-trained Random Forest model for regression (predicting `delta_fitness`)

## Project Structure

- `frontend/`: Contains the React/Vite web application.
- `backend/`: Contains the FastAPI server, machine learning pipeline, and model loading logic.
- `dataset/`: Contains the mutation datasets and feature engineering scripts used to train the model.
- `Interview/` & `Interview_Prep/`: Documentation and interview preparation materials regarding the architecture, dataset, and 3D visualization aspects of the project.

## Getting Started

### Prerequisites

- Node.js (v18+)
- Python (3.8+)

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install the required Python packages:
   ```bash
   pip install -r requirements.txt
   ```
3. Run the machine learning pipeline (if the model is not already generated):
   ```bash
   python ml_pipeline.py
   ```
   *(Note: `model.joblib` is excluded from version control due to its large size. You must train it locally.)*
4. Start the FastAPI server:
   ```bash
   uvicorn main:app --reload
   ```
   The backend will be available at `http://localhost:8000`.

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The frontend will be available at the local URL provided by Vite (usually `http://localhost:5173`).

## License

This project is open-source and available under the MIT License.
