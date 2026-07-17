# Timed Elevator Pitches: Viral Mutation Analyzer

*(Use these depending on how much time the interviewer gives you when they say "Tell me about your project.")*

## 30-Second Version (The Hook)
"I developed the Viral Mutation Analyzer, an AI-powered web application that predicts the evolutionary risk of viral mutations in real-time. By taking biological data—specifically amino acid changes—and converting them into numerical chemical properties like molecular weight, my Random Forest model accurately predicts if a mutation makes the virus more dangerous. It features a React frontend and a FastAPI Python backend, serving predictions in milliseconds."

---

## 1-Minute Version (The Standard Pitch)
"For my main project, I built the Viral Mutation Analyzer. It solves the problem of manually analyzing viral mutations, which is slow and prone to human error. 

I built a full-stack application. On the backend, I used Python and Scikit-Learn to train a Random Forest regression model. The core challenge was Feature Engineering: I had to write an algorithm to map alphabetical amino acids to their actual chemical properties, specifically hydrophobicity and molecular weight, because the change in these properties dictates the virus's fitness.

I deployed this model via a fast REST API using FastAPI. On the frontend, I built a dynamic React dashboard that allows researchers to input a mutation and instantly receive a risk classification—High, Moderate, or Low—along with an Explainable AI summary detailing exactly why the model made that decision. It bridges the gap between complex bioinformatics and actionable healthcare insights."

---

## 2-Minute Version (Adding Architecture & Metrics)
*(Include everything from the 1-minute version, then add:)*

"From an architectural standpoint, I decoupled the system into three layers. The ML pipeline handles data scrubbing and trains the model on an 80/20 split. To evaluate performance, I focused on Root Mean Squared Error (RMSE) and R-squared metrics, ensuring the model's predictions were highly correlated with real-world viral fitness data.

The application layer is a FastAPI server. I chose FastAPI because of its asynchronous capabilities and native integration with Pydantic, which strictly validates the JSON data coming from the frontend, preventing bad data from crashing the AI model. 

The presentation layer is built in React and TypeScript. I specifically used TypeScript to maintain strict type safety across the network boundary. Overall, the project demonstrates my ability to handle the entire software development lifecycle, from raw data engineering and model training to API design and frontend user experience."

---

## 5-Minute Version (The Deep Dive)
*(Use this only if they ask you to "give a detailed presentation" of your project.)*

**1. Problem Statement:** "Start by explaining the real-world problem: during a pandemic, viruses mutate. We need to know instantly if a mutation is dangerous (High Risk) without waiting weeks for lab tests."
**2. Data & Preprocessing:** "Explain how you got a CSV dataset, cleaned null values with Pandas, and isolated the target variable `delta_fitness`."
**3. Feature Engineering (Crucial):** "Spend 1 minute explaining how you converted Letters (A, V, C) to Numbers (Hydrophobicity, Weight) and calculated the `delta` (difference). Emphasize that AI needs numbers."
**4. Model Selection:** "Explain why Random Forest: robust, prevents overfitting, works well on tabular data, and provides feature importance."
**5. API Architecture:** "Explain the FastAPI setup. Mention `@app.on_event('startup')` to load the `.joblib` file only once into RAM for speed."
**6. Frontend:** "Discuss the React and TypeScript setup, the API integration using Axios/Fetch, and the importance of a good UI."
**7. Explainable AI:** "End on a strong note. Explain that doctors don't trust black boxes. Your system provides a text explanation (XAI) of *why* it predicted what it did, building trust."
**8. Limitations & Future:** "Show maturity by admitting it doesn't understand 3D protein folding (yet) and that Deep Learning would be the next step."
