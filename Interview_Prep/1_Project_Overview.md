# Project Overview: Viral Mutation Analyzer

## 1. Problem Statement
With the rapid mutation of viruses, tracking and predicting the impact of genetic changes is a major challenge for epidemiologists and healthcare professionals. Manually analyzing amino acid mutations to determine their evolutionary fitness and risk level is time-consuming and prone to human error. There is a critical need for an automated, AI-driven system that can instantly evaluate a mutation's risk based on its chemical properties.

## 2. Motivation
The COVID-19 pandemic highlighted the devastating impact of viral mutations (like the Delta and Omicron variants). If we can proactively predict how a mutation changes the "fitness" of a virus (how well it survives and spreads), we can take preventive measures faster. The motivation is to bridge the gap between complex bioinformatics and actionable healthcare insights using Machine Learning.

## 3. Real-World Problem Being Solved
When a virus mutates, a specific amino acid in its protein structure changes. This change can alter the virus's behavior, potentially making it more infectious or resistant to vaccines. 
**The problem solved is:** Quickly identifying which mutations are dangerous (High Risk) and which are benign (Low Risk) without waiting for weeks of laboratory testing.

## 4. Proposed Solution
An AI-powered web application that takes mutation data as input (the original amino acid, the new mutated amino acid, and its location) and predicts the `delta_fitness` (change in evolutionary fitness). The system translates biological letters into mathematical features (Hydrophobicity and Molecular Weight), feeds them into a trained Random Forest Regressor, and classifies the risk as High, Moderate, or Low. It also provides an Explainable AI (XAI) summary to justify its prediction.

## 5. Objectives
*   **Predictive Accuracy:** To build a robust ML model capable of accurately predicting the fitness impact of viral mutations.
*   **Real-time Analysis:** To provide a fast, responsive API (using FastAPI) that can serve predictions instantly.
*   **User-Friendly Interface:** To develop a dynamic, 3D-integrated frontend dashboard that visualizes the mutation risks clearly for end-users.
*   **Explainability:** To move beyond a "black box" model by providing simple, human-readable explanations (XAI) for why a mutation is considered risky.

## 6. Scope
*   **In-Scope:** Feature engineering of amino acid properties, training a Random Forest regression model, evaluating metrics (MSE, RMSE, R2), building a REST API, and providing a React-based frontend dashboard.
*   **Out-of-Scope:** Real-time extraction of live genomic sequences from external biological databases (like GISAID), wet-lab validation of predictions, and predicting tertiary 3D protein folding structures from scratch.

## 7. Expected Output
*   A trained `model.joblib` file capable of predicting `delta_fitness`.
*   A running FastAPI server that exposes a `/api/predict` endpoint.
*   A responsive React/TypeScript frontend that displays:
    *   The predicted fitness score.
    *   The Risk Classification (High/Moderate/Low).
    *   An easy-to-understand explanation of the chemical changes.
    *   Model performance metrics.

## 8. Future Scope
*   **Deep Learning Integration:** Upgrading from Random Forest to Advanced Deep Learning models (like Transformers or Graph Neural Networks) to understand sequence context.
*   **Database Integration:** Connecting to live genomic databases to automatically pull and analyze new mutations as they are discovered globally.
*   **3D Protein Visualization:** Integrating interactive 3D molecular viewers (like NGL viewer or 3Dmol.js) to visually pinpoint where the mutation occurred on the virus's spike protein.
*   **Batch Processing:** Allowing researchers to upload CSV files containing thousands of mutations for bulk analysis.
