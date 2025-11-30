# DFR BUST Reproducibility Repository

This repository provides supporting material for the dissertation:

> Digital Forensic Readiness to Mitigate Insider Threats in the SaaS Cloud Environment

It contains two main components:

1. A mock user interface that illustrates how a cybersecurity analyst could interact with the Digital Forensic Readiness to Bust Insider Threats (DFR BUST) framework.
2. A machine learning pipeline that reproduces the insider threat detection experiments and figures presented in the dissertation.

The goal of this repository is to support transparency and reproducibility of the core concepts, experiments, and visualisations used in the research.

## Repository Layout

At the root level the repository is structured as follows:

```text
dfr-bust-reproducibility/
├── README.md
├── ui/
│   ├── README.md
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   └── src/
│       ├── components/
│       │   ├── figma/
│       │   └── ui/
│       ├── data/
│       ├── guidelines/
│       └── styles/
├── pipeline/
│   ├── README.md
│   ├── requirements.txt
│   ├── working_data/
│   │   ├── LDAP/
│   │   ├── device.csv
│   │   ├── email.csv
│   │   ├── file.csv
│   │   ├── https.csv
│   │   └── logon.csv
│   └── notebooks/
│       ├── 00_information_for_research.ipynb
│       ├── 01_research_data_preparation.ipynb
│       ├── 02_feature_engineering.ipynb
│       ├── 03_processing.ipynb
│       ├── 03b_eda.ipynb
│       ├── 04a_oc_svm.ipynb
│       ├── 04b_iforest.ipynb
│       ├── 04c_LOF.ipynb
│       ├── 04d_elliptic.ipynb
│       ├── 04e_kmeans.ipynb
│       └── 05_comparison.ipynb
```

### `ui/` folder

The `ui` folder contains a Vite based React project that implements a mock Cybersecurity Analyst Dashboard for the DFR BUST framework. It is a front end only prototype that uses static or mock data to illustrate:

- alerts and scores from the Detection Engine Process,
- preserved artefacts from the Evidence Archival and Preservation component,
- analyst views from the Analyst and Forensic Review process,
- documentation related information from the Audit and Documentation process.

For instructions on how to install dependencies and run the mock interface, see `ui/README.md`.

### `pipeline/` folder

The `pipeline` folder contains the working data and Jupyter notebooks used to:

- ingest the CERT v6.2 logs,
- prepare and transform the data into user day profiles,
- engineer features,
- train anomaly detection models,
- generate the metrics and figures that appear in the Intelligent Behavioral Analytics chapter of the dissertation.

For instructions on how to create a virtual environment, install the required Python packages, and run the notebooks in sequence, see `pipeline/README.md`.

## Relation to the Dissertation

- The `ui` component supports the proof of concept scenario and analyst workflow described in Chapter 6.
- The `pipeline` component supports the data preparation, modeling, and evaluation work described in Chapter 5 and informs the evaluation in Chapter 7.

## Contact

For questions about this repository or the associated research, please contact:

**Gabriel Shoderu**
MSc Computer Science Candidate
University of Pretoria
