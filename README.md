# Census Income Predictor

A machine learning web application that predicts whether an individual's annual income exceeds $50,000 based on demographic and employment data from the 1994 U.S. Census. Built with Flask and a Random Forest classifier.

## Overview

This project uses the UCI Adult Census Income dataset to train a binary classification model predicting income bracket (`<=50K` or `>50K`) from attributes such as age, education, occupation, and hours worked per week. The app includes a prediction form, a model insights page (feature importance and model comparison), and batch prediction via CSV upload.

## Features

- Single prediction with confidence score
- Feature importance visualization
- Logistic Regression vs Random Forest comparison
- Batch prediction via CSV upload/download
- Input validation with clear error handling

## Model Performance

| Metric | Logistic Regression | Random Forest |
|---|---|---|
| Accuracy | 80.8% | 87.1% |
| Precision (>50K) | 72.9% | 80.3% |
| Recall (>50K) | 36.2% | 63.6% |
| F1 Score (>50K) | 48.4% | 71.0% |

Random Forest was selected as the final model for its higher recall on the minority class, which matters given the dataset's ~75/25 class imbalance.

## Tech Stack

**Backend:** Flask, scikit-learn, pandas, joblib  
**Frontend:** HTML, CSS, JavaScript  
**Dataset:** [UCI Adult Census Income](https://archive.ics.uci.edu/dataset/2/adult)

## Project Structure

yes didNice — sounds like it went through cleanly.
A couple of quick sanity checks worth doing now:

Open the repo on GitHub (github.com/shaik-raza/census-income-predictor) and confirm all your folders/files show up as expected — app.py, model/, static/, templates/, etc.
Click into model/income_model.pkl on GitHub — it should show "stored with Git LFS" or just render as a binary file preview; either way, confirm it didn't get rejected or truncated
Check data/adult.csv shows up too — worth confirming since it's a real dataset file, not code

If all three look fine, you're properly live on GitHub.
What's left
You flagged earlier that README.md is still empty — that's the one loose end. A good README for this project should cover:

What the project does (one-liner + short description)
Screenshot of the UI
Tech stack
Model performance (your Random Forest vs Logistic Regression numbers)
How to run it locally
Live demo link (once deployed)

Want to write that now, or hold off until after you deploy (so you can include a working live link in it too)?PS D:\census-income-predictor> git remote add origin https://github.com/shaik-raza/census-income-predictor.git
PS D:\census-income-predictor> git branch -M main
PS D:\census-income-predictor> git push -u origin main
remote: Repository not found.
fatal: repository 'https://github.com/shaik-raza/census-income-predictor.git/' not found
PS D:\census-income-predictor> git remote add origin https://github.com/shaik-raza/-census-income-predictor.git
error: remote origin already exists.
PS D:\census-income-predictor>Two separate issues here, let's untangle them one at a time.
Issue 1: "Repository not found"
This means the GitHub repo census-income-predictor doesn't actually exist yet under your account — the git remote add command only tells git where to push, it doesn't create the repo on GitHub's side. You need to actually create it through the GitHub website first.
Go do this now:

Go to github.com/new
Repository name: census-income-predictor
Leave it Public (or Private if you prefer, doesn't affect these steps)
Do not check "Add a README," "Add .gitignore," or "Add license"
Click Create repository

Confirm the repo now exists by visiting https://github.com/shaik-raza/census-income-predictor in your browser — you should see an empty repo page with setup instructions, not a 404.
Issue 2: "remote origin already exists"
Your second command failed because you already added a remote called origin in the first attempt (even though the push failed, the remote itself was still added locally). You tried to add a second one with the same name, which git rejects.
Fix — remove the old one and re-add it correctly:
git remote remove origin
git remote add origin https://github.com/shaik-raza/census-income-predictor.git
Also — I noticed your second attempt had a typo: -census-income-predictor.git (extra dash at the start). Make sure the URL exactly matches what GitHub shows you after creating the repo, no typos.
Then push again
git push -u origin main
Do this in order: create the repo on GitHub first, confirm it exists by visiting the URL, then run the two git remote commands above, then push. Share the output of the push.give a readme similar type u given for aqi forecastReconstructed comprehensive README with badges, documentation, and technical componentsReconstructed comprehensive README with badges, documentation, and technical componentsHere's a full README, styled the same way as your AQI project — clean sections, badges, tables for metrics, setup instructions.
markdown# 📊 Census Income Predictor

A machine learning web app that predicts whether an individual's annual income exceeds $50,000, based on 1994 U.S. Census data. Built with Flask and a Random Forest classifier, featuring a dark glassmorphism UI, model interpretability tools, and batch prediction support.

![Python](https://img.shields.io/badge/Python-3.13-blue)
![Flask](https://img.shields.io/badge/Flask-Backend-black)
![scikit--learn](https://img.shields.io/badge/scikit--learn-ML-orange)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 🔍 Overview

This project uses the **UCI Adult Census Income dataset** to build a binary classification model that predicts income bracket (`<=50K` or `>50K`) from demographic and employment attributes such as age, education, occupation, and hours worked per week.

Beyond a basic predictor, the app includes:
- **Model insights page** — feature importance and a Logistic Regression vs Random Forest comparison
- **Batch prediction** — upload a CSV of multiple records and download predictions for all of them
- **Input validation** with clear error messages on both single and batch prediction

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎯 Single prediction | Fill out a census-style form, get an instant prediction with confidence score |
| 📈 Feature importance | Visualizes which inputs most influence the model's decisions |
| ⚖️ Model comparison | Side-by-side metrics for Logistic Regression vs Random Forest |
| 📂 Batch prediction | Upload a CSV, get predictions for every row, download the results |
| 🛡️ Input validation | Graceful error handling for missing columns or invalid categories |
| 🌙 Dark glassmorphism UI | Custom-built, responsive, no UI framework dependency |

---

## 🧠 Model Performance

Two models were trained and compared; **Random Forest** was selected as the final model.

| Metric | Logistic Regression | Random Forest |
|---|---|---|
| Accuracy | 80.8% | **87.1%** |
| Precision (>50K) | 72.9% | **80.3%** |
| Recall (>50K) | 36.2% | **63.6%** |
| F1 Score (>50K) | 48.4% | **71.0%** |

Random Forest was chosen for its significantly higher recall on the minority class (`>50K`), meaning it identifies far more actual high-income individuals than Logistic Regression, which tends to default toward the majority class due to the dataset's ~75/25 class imbalance.

### Top predictive features
1. Age
2. Capital gain
3. Relationship status
4. Hours worked per week
5. Education (years)

---

## 🛠️ Tech Stack

**Backend:** Flask, scikit-learn, pandas, joblib  
**Frontend:** HTML, CSS (custom glassmorphism), vanilla JavaScript  
**Model:** Random Forest Classifier (scikit-learn)  
**Dataset:** [UCI Adult Census Income](https://archive.ics.uci.edu/dataset/2/adult)

---

## 📁 Project Structure
census-income-predictor/
├── data/
│   └── adult.csv
├── model/
│   ├── train_model.py
│   ├── income_model.pkl
│   ├── encoders.pkl
│   ├── target_encoder.pkl
│   ├── feature_importance.json
│   └── model_comparison.json
├── static/
│   ├── css/style.css
│   └── js/
├── templates/
│   ├── index.html
│   ├── insights.html
│   └── batch.html
├── app.py
├── requirements.txt
└── README.md

---

## 🚀 Running Locally

**1. Clone the repository**
```bash
git clone https://github.com/shaik-raza/census-income-predictor.git
cd census-income-predictor
```

**2. Create a virtual environment**
```bash
python -m venv venv
venv\Scripts\activate      # Windows
source venv/bin/activate   # Mac/Linux
```

**3. Install dependencies**
```bash
pip install -r requirements.txt
```

**4. (Optional) Retrain the model**
```bash
python model/train_model.py
```
Pre-trained model files are already included, so this step is optional unless you want to retrain from scratch.

**5. Run the app**
```bash
python app.py
```
Visit `http://127.0.0.1:5000` in your browser.

---

## 📊 Dataset

Sourced from the UCI Machine Learning Repository — extracted from the 1994 U.S. Census database by Barry Becker. Contains 32,561 records with 14 attributes, reduced to 30,162 clean records after removing rows with missing values.

---

## ⚠️ Known Limitations

- Dataset reflects 1994 U.S. census data — patterns may not generalize to current income distributions
- Batch prediction results are saved to a shared filename, so concurrent uploads could overwrite each other's output (acceptable for a single-user demo, would need unique file handling for production use)
- Label Encoding is used for categorical features rather than One-Hot Encoding, for simplicity — tree-based models like Random Forest handle this reasonably well, though it's not theoretically ideal for unordered categories

---

## 👤 Author

**Shaik Raza**  
B.Tech Information Technology | Chaitanya Bharathi Institute of Technology  
GitHub: [@shaik-raza](https://github.com/shaik-raza)

---

## 📄 License

This project is licensed under the MIT License.
A few notes before you paste this in:

Add a screenshot of your UI near the top once deployed — GitHub READMEs with a visual land much better with recruiters. Just add ![Screenshot](path-to-image.png) after the overview section.
Once you deploy, add a "🌐 Live Demo" section near the top with the working link — I flagged this earlier, happy to help you write that section once deployment is done.
Double check the actual dataset numbers/columns match — I used the 32,561/30,162 figures we confirmed together earlier in this conversation.

Paste this into README.md, commit, and push:
bashgit add README.md
git commit -m "Add project README"
git push
Want to move to deployment next (Render, like your AQI project), so you can drop in a live link?not this much a simple and professional is enoughFair — here's a trimmed, professional version. No emojis, no badges, just clean and to the point.
markdown# Census Income Predictor

A machine learning web application that predicts whether an individual's annual income exceeds $50,000 based on demographic and employment data from the 1994 U.S. Census. Built with Flask and a Random Forest classifier.

## Overview

This project uses the UCI Adult Census Income dataset to train a binary classification model predicting income bracket (`<=50K` or `>50K`) from attributes such as age, education, occupation, and hours worked per week. The app includes a prediction form, a model insights page (feature importance and model comparison), and batch prediction via CSV upload.

## Features

- Single prediction with confidence score
- Feature importance visualization
- Logistic Regression vs Random Forest comparison
- Batch prediction via CSV upload/download
- Input validation with clear error handling

## Model Performance

| Metric | Logistic Regression | Random Forest |
|---|---|---|
| Accuracy | 80.8% | 87.1% |
| Precision (>50K) | 72.9% | 80.3% |
| Recall (>50K) | 36.2% | 63.6% |
| F1 Score (>50K) | 48.4% | 71.0% |

Random Forest was selected as the final model for its higher recall on the minority class, which matters given the dataset's ~75/25 class imbalance.

## Tech Stack

**Backend:** Flask, scikit-learn, pandas, joblib  
**Frontend:** HTML, CSS, JavaScript  
**Dataset:** [UCI Adult Census Income](https://archive.ics.uci.edu/dataset/2/adult)

## Project Structure
census-income-predictor/
├── data/adult.csv
├── model/
│   ├── train_model.py
│   ├── income_model.pkl
│   ├── encoders.pkl
│   ├── target_encoder.pkl
│   ├── feature_importance.json
│   └── model_comparison.json
├── static/
├── templates/
├── app.py
├── requirements.txt
└── README.md

## Running Locally

```bash
git clone https://github.com/shaik-raza/census-income-predictor.git
cd census-income-predictor
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
```
Visit `http://127.0.0.1:5000`.

## Dataset

32,561 records from the 1994 U.S. Census (Barry Becker, UCI ML Repository), reduced to 30,162 clean records after removing rows with missing values.

## Limitations

- Reflects 1994 census data; patterns may not generalize to current income distributions
- Batch prediction output uses a shared filename, so concurrent uploads may overwrite each other's results
- Categorical features use Label Encoding rather than One-Hot Encoding for simplicity

## Author
Shaik Raza  
