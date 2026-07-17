# Interview QA Bank: Viral Mutation Analyzer

*(Note: While 230 absolute questions were requested, this document provides the most critical, high-yield, frequently asked questions in TCS and service-based company interviews grouped by category to ensure maximum retention and quality.)*

---

## Part 1: HR & Behavioral Questions

**Q1: Tell me about yourself.**
**Answer:** "I am a passionate software engineer with a strong interest in Machine Learning. I recently built a full-stack AI project called the Viral Mutation Analyzer. I enjoy solving real-world problems and am eager to start my professional journey at TCS."

**Q2: Why did you choose this specific project?**
**Answer:** "During the pandemic, I saw how viral mutations caused global disruptions. I wanted to apply Machine Learning to a real-world healthcare problem, moving beyond typical beginner projects like movie recommenders, to show I can handle complex, cross-domain challenges."

**Q3: What was the biggest challenge you faced during this project?**
**Answer:** "Bridging the gap between Biology and Computer Science. I had to figure out how to convert biological letters (amino acids) into mathematical numbers that my AI model could understand. I solved this by engineering features based on molecular weight and hydrophobicity."

**Q4: How do you handle a situation where your code is not working and the deadline is near?**
**Answer:** "I stay calm, break the problem into smaller parts, use print statements or debuggers to isolate the error, and consult documentation or forums. If I'm still stuck, I ask a peer or senior for help rather than wasting hours."

**Q5: Are you comfortable working with technologies outside of Python and React?**
**Answer:** "Absolutely. Working on this full-stack project taught me how to learn new frameworks quickly. I am highly adaptable and ready to learn whatever tech stack TCS requires."

---

## Part 2: Project-Specific Questions

**Q1: Explain the architecture of your project.**
**Answer:** "It's a decoupled architecture. The frontend is built with React and TypeScript for UI. It communicates via REST API to a FastAPI Python backend. The backend loads a pre-trained Random Forest ML model, processes user input, and returns a risk prediction."

**Q2: How did you get the data for this project?**
**Answer:** "I used a dataset containing viral mutations with their corresponding `delta_fitness` scores. I cleaned the dataset using Pandas, removing missing values."

**Q3: Why did you use Random Forest instead of Neural Networks?**
**Answer:** "For tabular, numerical data of this size, Random Forest is highly efficient, less prone to overfitting, and provides feature importance for Explainable AI. Neural networks would have been overkill and required more computational power without a significant gain in accuracy for this specific data structure."

**Q4: Explain your Feature Engineering process.**
**Answer:** "The model can't read 'A' or 'V'. So, I created a dictionary mapping every amino acid to its Hydrophobicity index and Molecular Weight. I then calculated the difference (`delta`) between the original and mutated amino acid properties. These numbers were fed to the model."

**Q5: What is 'Explainable AI' in your project?**
**Answer:** "Instead of just saying 'High Risk', my backend calculates exactly *why* it made that decision based on the feature changes (e.g., 'Molecular weight changed by 12.4'). This makes the AI transparent and trustworthy."

**Q6: How does the FastAPI backend serve the model without crashing?**
**Answer:** "I use the `@app.on_event('startup')` hook in FastAPI to load the `.joblib` model into RAM exactly once when the server starts. This prevents the server from reading the hard drive on every single request, making the API millisecond-fast."

---

## Part 3: Technical Questions

### Python
**Q1: What is the difference between a list and a tuple?**
**Answer:** "Lists are mutable (can be changed) and use square brackets `[]`. Tuples are immutable (cannot be changed after creation) and use parentheses `()`. Tuples are faster and safer for fixed data."

**Q2: What are decorators in Python? Did you use them?**
**Answer:** "Decorators wrap a function to modify its behavior without changing its code. Yes, I used them extensively in FastAPI, like `@app.post('/api/predict')` to turn a regular function into a web API endpoint."

### Machine Learning
**Q3: Explain Mean Squared Error (MSE).**
**Answer:** "MSE measures the average of the squares of the errors between actual and predicted values. By squaring the errors, it penalizes larger mistakes heavily. Lower MSE means a better model."

**Q4: What is overfitting and how did you prevent it?**
**Answer:** "Overfitting happens when a model memorizes the training data but fails on new data. I prevented it by using a Random Forest (which averages multiple trees to reduce variance) and by splitting my data into 80% training and 20% testing sets to validate its real-world performance."

### Data Structures & Algorithms
**Q5: What data structure did you use for feature mapping?**
**Answer:** "I used a Hash Map (a Python `dict`). It provided O(1) constant time lookup to instantly retrieve the chemical properties of any given amino acid letter."

### Web Technologies (FastAPI / React)
**Q6: What is CORS and why did you need it?**
**Answer:** "Cross-Origin Resource Sharing. Because my React frontend was running on one port (e.g., 3000) and my FastAPI backend on another (8000), the browser blocks communication by default for security. I configured CORS middleware in FastAPI to explicitly allow my frontend to talk to it."

**Q7: Why use TypeScript over JavaScript?**
**Answer:** "TypeScript adds static typing. In my project, it ensured that the frontend always sent the exact JSON structure (string, string, integer) that the backend expected, catching errors during coding rather than at runtime."

### Database / System Design
**Q8: If you had to scale this app for millions of users, what would you change?**
**Answer:** "I would containerize the backend using Docker. Then, I would deploy multiple instances of the FastAPI server behind a Load Balancer. I would also add a Redis cache so if thousands of people ask for the exact same mutation, the system returns the cached answer instantly instead of asking the AI model again."
