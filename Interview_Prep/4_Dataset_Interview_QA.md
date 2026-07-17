# Dataset & Feature Interview Q&A Bank

## Beginner Level

**Q1: What is the size of your dataset?**
**Answer:** It contains 122,451 records (rows) of viral mutations.
↳ *Cross Question:* Is 122k records enough for Deep Learning?
↳ *Answer:* It is borderline. It is excellent for Random Forest (Machine Learning), but deep learning models like LSTMs or Transformers usually require millions of records to prevent overfitting and truly learn sequence context.

**Q2: What is the target variable in your dataset?**
**Answer:** The target variable is `delta_fitness`, which is a continuous numerical value representing how much the mutation helped or hurt the virus.
↳ *Cross Question:* Since it's continuous, what type of ML problem is this?
↳ *Answer:* It is a Regression problem, which is why I used Random Forest Regressor rather than a Classifier.

**Q3: How did you handle missing values?**
**Answer:** I used Pandas `dropna()` to remove any rows missing critical information like the amino acids, site, or the target fitness score.
↳ *Cross Question:* Why didn't you impute (fill in) the missing values with the mean or median?
↳ *Answer:* In bioinformatics, filling in a synthetic "average" amino acid mutation makes no scientific sense and would severely corrupt the model's understanding of real-world chemistry. Dropping them was the only safe option.

## Intermediate Level

**Q4: Explain the feature `aa_site`. Why is it just an integer?**
**Answer:** `aa_site` represents the specific position index on the protein chain where the mutation occurred. It is an integer because proteins are sequences of amino acids. 
↳ *Cross Question:* Does the Random Forest treat `aa_site` as a continuous number or categorical?
↳ *Answer:* Random Forest natively treats it as continuous, which is a slight limitation. It might incorrectly assume site 100 is "twice as much" as site 50. In a perfect world, if I had more memory, I might One-Hot Encode the sites, or use an embedding layer in Deep Learning.

**Q5: Why did you ignore columns like `expected_count` or `actual_count`?**
**Answer:** I wanted my model to predict biological fitness based *strictly* on the chemical properties of the mutation (Hydrophobicity and Weight). If I included "counts" (which is essentially how many times scientists saw the virus in a lab), it would cause **Data Leakage**. The model would just memorize that high counts equal high fitness, rather than learning the actual chemistry.

**Q6: What is Feature Engineering and how did you apply it?**
**Answer:** Feature engineering is creating new data from existing data to help the model learn better. I took the original and mutated amino acid weights and subtracted them to create a `delta_weight` feature.
↳ *Cross Question:* Why is the delta better than just the raw weights?
↳ *Answer:* Because the *change* (the shock to the system) is what drives evolution. A virus going from weight 10 to 20 (+10 delta) is biologically different than going from 100 to 110 (+10 delta), but the delta highlights that a shift occurred.

## Advanced Level

**Q7: Your target is continuous (Regression). How do you eventually tell the user if it's "High Risk" or "Low Risk"?**
**Answer:** I apply a threshold in the backend logic. The model outputs a raw float (e.g., `0.8`). My FastAPI server has an `if/else` block: If `prediction > 0.5`, classify as High Risk. If `prediction < 0.0`, classify as Low Risk.
↳ *Cross Question:* How did you choose the threshold of 0.5?
↳ *Answer:* It is based on biological domain knowledge. A delta fitness above 0 implies an evolutionary advantage, but I set it to 0.5 to ensure high confidence and avoid false alarms (False Positives) that might panic healthcare workers.

**Q8: Explain how Random Forest splits nodes based on your features.**
**Answer:** During training, the tree looks at all features (like `delta_weight`) and tries splitting the data at different values (e.g., `delta_weight > 10`). It calculates the Mean Squared Error (MSE) of the resulting child nodes. It chooses the split that reduces the MSE the most (Variance Reduction).

**Q9: If you had a highly imbalanced dataset (e.g., 99% neutral mutations, 1% dangerous), how would you handle it in Regression?**
**Answer:** Imbalance is tricky in Regression. I could use SMOGN (Synthetic Minority Over-Sampling Technique for Regression) to generate synthetic dangerous mutations, or I could use sample weighting during training to heavily penalize the model when it gets the 1% dangerous mutations wrong.
