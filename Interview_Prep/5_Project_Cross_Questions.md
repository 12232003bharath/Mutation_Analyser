# Cross Questions: Viral Mutation Analyzer

*(Interviewer trick: They will ask a basic question, and whatever you answer, they will pick a word from it and ask the next question. This document trains you for that recursive style).*

---

### **Thread 1: The Machine Learning Choice**

**Q1: What algorithm did you use for the AI model?**
**Answer:** I used a Random Forest Regressor.

↳ **Cross Question 1.1:** Why not just a single Decision Tree?
**Answer:** A single Decision Tree is prone to overfitting; it memorizes the training data but fails on unseen data. Random Forest creates many trees and averages their outputs, reducing variance and making predictions much more stable.

↳ **Cross Question 1.2:** How exactly does Random Forest combine the outputs of the multiple trees in your regression task?
**Answer:** Since my target (`delta_fitness`) is a continuous numerical value (Regression), the Random Forest takes the average (mean) of the predictions from all the individual decision trees.

↳ **Cross Question 1.3:** Does increasing the number of trees always improve accuracy?
**Answer:** No. After a certain point, adding more trees (e.g., going from 500 to 5000) won't significantly improve the R2 score, but it will massively increase the computational cost and training time. I used 50 trees (`n_estimators=50`) to balance speed and accuracy.

---

### **Thread 2: Data Preprocessing & Feature Engineering**

**Q2: How did you handle the biological letters in your dataset?**
**Answer:** Machine learning models only understand numbers, so I mapped each amino acid letter to its chemical properties: Hydrophobicity and Molecular Weight.

↳ **Cross Question 2.1:** Why those two specific properties?
**Answer:** Because protein structure and function are heavily dictated by how they interact with water (hydrophobicity) and their physical size (molecular weight). Changes in these two metrics are strong indicators of a functional mutation.

↳ **Cross Question 2.2:** What data structure did you use for mapping this?
**Answer:** I used a Python dictionary (Hash Map).

↳ **Cross Question 2.3:** What is the time complexity of retrieving a value from a dictionary?
**Answer:** The average time complexity is O(1) constant time, which makes the feature engineering incredibly fast.

---

### **Thread 3: API & Deployment**

**Q3: How does your frontend get the prediction from the backend?**
**Answer:** The frontend sends a JSON payload to a REST API endpoint I built using FastAPI.

↳ **Cross Question 3.1:** What HTTP method did you use for this endpoint and why?
**Answer:** I used a POST request. Even though I am "getting" a prediction, I am sending a data payload (the mutation details) in the request body. GET requests shouldn't have a body.

↳ **Cross Question 3.2:** How do you ensure the frontend doesn't send malicious or broken data, like a string instead of an integer for the `aa_site`?
**Answer:** I used Pydantic in FastAPI. I defined a `MutationRequest` class that strictly enforces data types. If the frontend sends wrong data, Pydantic automatically rejects it with an HTTP 422 Unprocessable Entity error before it even touches the AI model.

↳ **Cross Question 3.3:** What happens if the server restarts? Does it have to retrain the model?
**Answer:** No. The model was trained beforehand and saved to the hard drive as a `.joblib` file. When the FastAPI server starts, it simply loads this binary file into memory in a fraction of a second.
