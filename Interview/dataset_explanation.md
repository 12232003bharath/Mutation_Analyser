# Interview Prep: Dataset Explanation

**Project:** Viral Mutation Analyzer (AI-Driven Risk Classification)
**Dataset:** SARS-CoV-2 Mutation Fitness Dataset (Bloom Lab)

## 1. What is this dataset?
**Name:** Comprehensive SARS-CoV-2 Amino Acid Fitness Dataset.
**Source:** Processed globally aggregated sequencing data curated by the Bloom Lab (leaders in viral evolution research).

This dataset contains the estimated **evolutionary fitness** of almost every possible single amino acid mutation across the SARS-CoV-2 viral genome. 

In simple terms: It looks at what happens if a specific part of the virus (like the Spike protein) changes one of its building blocks (amino acids). Does the virus get stronger, or does the mutation break the virus?

## 2. Key Features (The Columns we care about)
If the interviewer asks what features you engineered or analyzed, reference these:
*   `gene`: Which part of the virus mutated (e.g., the Spike protein 'S', or the Envelope 'E').
*   `aa_site`: The exact position number where the mutation occurred.
*   `clade_founder_aa` / `mutant_aa`: The original amino acid vs. what it mutated into.
*   `expected_count` vs `actual_count`: How many times scientists *expected* to see this mutation vs. how many times it *actually* appeared in the real world.
*   **Target Variable:** `delta_fitness` *(This is the most critical column).*

## 3. What is `delta_fitness`? (Your Prediction Target)
`delta_fitness` is a statistically derived score that measures the **risk or evolutionary advantage** of a mutation.
*   **Positive Score (`> 0`)**: The mutation is highly beneficial to the virus (meaning it's **high-risk** to humans). It helps the virus spread faster or evade antibodies.
*   **Negative Score (`< 0`)**: The mutation damages the virus. It's essentially an evolutionary dead-end.

For our project, we are training our Machine Learning model to **predict this `delta_fitness` score** based on the properties of the amino acid changes.

## 4. Why use THIS dataset? (The Interview "Selling Points")

When you explain your project to an interviewer, you want to show that you are solving a complex, real-world problem. Here is why this dataset makes you look like a Lead Architect:

**A. It avoids "Toy Data" Syndrome:**
Interviewers are tired of seeing the same Kaggle datasets (like the Titanic or Iris datasets). By using actual Deep Mutational Scanning and phylodynamic fitness data, you are demonstrating your ability to handle complex, domain-specific scientific data—which requires strong analytical thinking.

**B. Feature Engineering Potential:**
This dataset forces you to do real feature engineering. An ML model doesn't understand "Alanine mutated to Valine". You will have to mathematically encode the properties of these amino acids (like their polarity, size, or charge) so the model can find patterns. This proves you know *how* ML works under the hood.

**C. Business/Real-World Impact:**
You can explain to the interviewer: *"By predicting the `delta_fitness` of hypothetical mutations, this AI platform can serve as an early warning system. It flags newly discovered viral sequences that are predicted to have high evolutionary fitness before they become global variants of concern."*
