# Resume Based Questions: Viral Mutation Analyzer

*(If this project is on your resume, expect the interviewer to scan the keywords (React, FastAPI, Random Forest, Machine Learning) and ask these specific questions.)*

**Q1: I see 'Viral Mutation Analyzer' on your resume. What was your specific role in this?**
**Answer:** "As it was a solo project, I was responsible for the entire end-to-end lifecycle. I acted as the Data Engineer (cleaning data and feature engineering), the Machine Learning Engineer (training the Random Forest model), and the Full-Stack Developer (building the FastAPI backend and React frontend)."

**Q2: Your resume mentions you achieved high accuracy with a Random Forest model. How did you measure that accuracy?**
**Answer:** "Since I was predicting a continuous numerical value (`delta_fitness`), I couldn't use standard classification accuracy (like percentages). Instead, I evaluated the model using Mean Squared Error (MSE), Root Mean Squared Error (RMSE), and the R2 score. My goal was to minimize RMSE and push the R2 score as close to 1.0 as possible."

**Q3: You used React for the frontend. Did you use any state management?**
**Answer:** "Yes, I used React Hooks, specifically `useState` to manage the form inputs (the amino acids and position) and the API response data, and `useEffect` to handle any side effects or component mounting logic."

**Q4: Why did you choose FastAPI over Flask or Django, which are more common for beginners?**
**Answer:** "I chose FastAPI because of its raw performance. It is built on Starlette and Pydantic, making it asynchronous and significantly faster than Flask. Additionally, it automatically generates Swagger UI documentation, which made testing my Machine Learning endpoints incredibly easy during development."

**Q5: What were the main challenges you faced in this project?**
**Answer:** "The biggest challenge was translating a biological problem into a mathematical one. I had to research how amino acids affect protein structure and realized I needed to convert alphabetical characters into Hydrophobicity and Molecular Weight values so the Random Forest could process them."

**Q6: What is something you would improve if you had another month to work on this?**
**Answer:** "I would integrate an automated data pipeline to pull live mutation data directly from global databases like GISAID or NCBI. I would also explore Deep Learning (like Transformers) to see if analyzing the entire protein sequence, rather than just isolated point mutations, yields better predictions."

**Q7: Can you draw the architecture diagram for me? (Or explain it verbally)**
**Answer:** *(Verbal Diagram Explanation)*: "It consists of three layers. 
1. **The Client Layer:** A React UI where the user inputs data. 
2. **The Logic/API Layer:** A FastAPI server. When a POST request hits `/predict`, the server executes the feature engineering script.
3. **The ML Layer:** A pre-trained `joblib` file (Random Forest) loaded in the server's RAM. It takes the engineered features, computes the prediction, and passes it back up the chain to the client."
