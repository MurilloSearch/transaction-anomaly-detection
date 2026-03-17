# Anomaly Detection System

## Overview

This repository contains a backend system for detecting anomalous behavior in financial transactions and generating client-level analytics.

The system combines a **NestJS backend**, **PostgreSQL database**, and a **Python (FastAPI) microservice** that performs anomaly detection using machine learning models.

## Architecture

PostgreSQL → NestJS (API Backend)  
↓  
Data processing / CSV transformation  
↓  
Python FastAPI microservice (ML inference)  
↓  
JSON response (metrics & anomalies)  
↓  
NestJS stores results in PostgreSQL (client_stats & alerts)

## Project Structure


```text
anomaly-detection/
├── src/                      # NestJS backend
│   ├── analytics/            # ML integration and metrics
│   ├── alerts/               # Anomaly alerts
│   ├── auth/                 # Authentication & authorization
│   ├── clients/              # Client profiling (KYC)
│   ├── transactions/         # Transaction handling
│   ├── users/                # System users
│   ├── watchlist/            # High-risk entities
│   ├── database/             # Database config
│   └── main.ts
├── ml/                       # Python ML microservice
│   ├── app.py
│   ├── predict_anomalies.py
│   ├── requirements.txt
│   └── start_model.sh
└── package.json
```


## Getting Started

### Install dependencies

npm install

#### Run backend (NestJS)
npm run start

#### Run ML microservice
cd ml
pip install -r requirements.txt
bash start_model.sh

The FastAPI service runs on:

http://localhost:8000

## Workflow

Backend retrieves transaction data from PostgreSQL

Data is processed and prepared for analysis

Python microservice performs anomaly detection

Results are returned as JSON

Backend stores:

client metrics (statistics)

anomaly alerts

## Core Modules

auth → authentication & authorization

users → internal users

clients → entities under analysis (KYC context)

transactions → financial activity data

analytics → ML integration and processing

alerts → anomaly-based alerts

watchlist → high-risk entities

## Machine Learning

The system uses unsupervised anomaly detection techniques:

Isolation Forest

Local Outlier Factor (LOF)

These models detect unusual transaction patterns without requiring labeled data.

### Main endpoint:

GET /analytics

Triggers:

data extraction

ML processing

anomaly detection

metrics storage

Other endpoints support user, client, transaction, and alert management.

## Tech Stack

Node.js / NestJS

PostgreSQL

Python / FastAPI

scikit-learn

AWS (Lambda, DynamoDB concepts applied in design)

## Notes

This repository is a portfolio version of an anomaly detection system.

Some components from the original working environment are not included:

trained ML model (.pkl)

real datasets (transactions / users)

data ingestion scripts (e.g., scrapers)

These were excluded to avoid sharing sensitive or proprietary information.

Future Improvements

Add synthetic datasets for local testing

Re-train and include a demo ML model

Improve reproducibility (end-to-end setup)

Add architecture diagrams

Include sample API responses

