# DFR BUST Machine Learning Pipeline (`pipeline`)

This folder contains the machine learning pipeline used to reproduce the data preparation, feature engineering, modeling, and evaluation workflow described in the dissertation titled:

**Digital Forensic Readiness to Mitigate Insider Threats in the SaaS Cloud Environment**

The pipeline is implemented through a sequence of Jupyter notebooks that follow a strict numerical order. These notebooks generate all intermediate datasets, final evaluation metrics, and visualisations referenced in the study.

---

## 1. Dataset Information

The CERT Insider Threat Dataset is **not included** in this repository due to its size and licensing conditions.

You can download it from the official source:

Dataset page:
https://kilthub.cmu.edu/articles/dataset/Insider_Threat_Test_Dataset/12841247/1

The version used in this research is **r6.2** and can be downloaded directly from:
https://kilthub.cmu.edu/articles/dataset/Insider_Threat_Test_Dataset/12841247/1?file=24844280

The file name is:

```
r6.2.tar.bz2
```

File size: **22.18 GB**

### 1.1 After Downloading

Extract the archive and copy the **contents** of the extracted directory into:

```
pipeline/working_data/
```

The folder structure should look like this:

```text
pipeline/
├── README.md
├── requirements.txt
├── working_data/
│   ├── LDAP/
│   ├── device.csv
│   ├── email.csv
│   ├── file.csv
│   ├── https.csv
│   └── logon.csv
└── notebooks/
    ├── 00_information_for_research.ipynb
    ├── 01_research_data_preparation.ipynb
    ├── 02_feature_engineering.ipynb
    ├── 03_processing.ipynb
    ├── 03b_eda.ipynb
    ├── 04a_oc_svm.ipynb
    ├── 04b_iforest.ipynb
    ├── 04c_LOF.ipynb
    ├── 04d_elliptic.ipynb
    ├── 04e_kmeans.ipynb
    └── 05_comparison.ipynb
```

---

## 2. Environment Setup

You will need:

- Python 3.9 or later
- `pip`
- Jupyter Notebook or JupyterLab

---

## 3. Creating a Virtual Environment

Navigate to the pipeline directory:

```bash
cd pipeline
```

### 3.1 Windows (PowerShell)

```bash
python -m venv .venv
.\.venv\Scripts\Activate
```

### 3.2 Linux or macOS

```bash
python3 -m venv .venv
source .venv/bin/activate
```

Once activated you should see `(.venv)` at the start of your terminal prompt.

---

## 4. Installing Dependencies

With the virtual environment activated run:

```bash
pip install -r requirements.txt
```

If Jupyter is not installed globally you may also run:

```bash
pip install jupyter
```

---

## 5. Running Jupyter

Start Jupyter Notebook:

```bash
jupyter notebook
```

or JupyterLab:

```bash
jupyter lab
```

Then open the `notebooks/` directory.

---

## 6. Notebook Execution Order

Run the notebooks in the following sequence:

### 1. **00_information_for_research.ipynb**
Initial overview and sanity checks on the dataset.

### 2. **01_research_data_preparation.ipynb**
Loads raw logs, merges data sources, cleans columns, handles timestamps, and constructs unified event tables.

### 3. **02_feature_engineering.ipynb**
Builds user day profiles, aggregates behavioural statistics, and produces the main feature dataset.

### 4. **03_processing.ipynb**
Normalisation, encoding, scaling, and preparation for modelling.

### 5. **03b_eda.ipynb**
Exploratory data analysis: feature distributions, correlations, PCA plots. Images saved automatically.

### 6. **04a_oc_svm.ipynb**
Training and evaluation of the One Class SVM.

### 7. **04b_iforest.ipynb**
Training and evaluation of Isolation Forest.

### 8. **04c_LOF.ipynb**
Training and evaluation of Local Outlier Factor.

### 9. **04d_elliptic.ipynb**
Training and evaluation of Elliptic Envelope.

### 10. **04e_kmeans.ipynb**
Running unsupervised K Means clustering.

### 11. **05_comparison.ipynb**
Generates the final combined evaluation metrics, confusion matrices, scenario level summaries, and figures used in the dissertation.

All images and metrics generated in Step 05 are saved inside the notebooks directory for reuse.

---

## 7. Output Summary

After running all notebooks:

- Cleaned datasets appear in folders created automatically inside `notebooks/`
- Feature tables are saved under `notebooks/data/`
- Model outputs and evaluation summaries are stored inside model specific subdirectories
- Final confusion matrices and plots appear in folders under `notebooks/`

These outputs correspond directly to the figures and tables used in the dissertation.

---

## 8. Notes

- Ensure that the dataset filenames match the expected CERT r6.2 naming.
- Ensure that the LDAP directory from the dataset is placed correctly.
- Running the full pipeline requires moderate memory and processing power.

---

## 9. Contact

For questions about this pipeline or the associated research, please contact:

**Gabriel Shoderu**
MSc Computer Science Candidate
University of Pretoria
