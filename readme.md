# ATS Resume Analyzer

A full-stack ATS (Applicant Tracking System) Resume Analyzer built using **React**, **Node.js**, and **Python FastAPI**.

The application allows users to upload a PDF resume, analyzes it using Python, and displays useful insights such as extracted skills, education, experience, resume score, and missing sections.

---

## Features

- Upload PDF resumes
- Extract resume text
- Extract candidate information
  - Name
  - Email
  - Phone Number
- Detect technical skills
- Extract education details
- Extract work experience
- Calculate ATS Resume Score
- Calculate Word Count
- Detect Missing Resume Sections
- Determine Candidate Experience Level
- React frontend with modern UI
- Node.js ↔ Python communication using HTTP

---

## Tech Stack

### Frontend

- React
- Vite
- CSS

### Backend

- Node.js
- Express.js
- Multer
- Axios

### Python Service

- FastAPI
- pdfplumber
- Regular Expressions (Regex)
- Uvicorn

---

## Project Structure

```
ATS-Resume-Analyzer
│
├── frontend
│   ├── src
│   └── ...
│
├── backend
│   ├── uploads
│   ├── app.js
│   └── package.json
│
└── python-service
    ├── app.py
    ├── pdf_parser.py
    ├── extractor.py
    ├── scorer.py
    ├── requirements.txt
    └── venv
```

---

## Installation

### 1. Clone Repository

```bash
git clone https://github.com/yourusername/ATS-Resume-Analyzer.git

cd ATS-Resume-Analyzer
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

Runs on

```
http://localhost:5173
```

---

## Backend

```bash
cd backend

npm install

node app.js
```

Runs on

```
http://localhost:3000
```

---

## Python Service

Create Virtual Environment

```bash
python -m venv venv
```

Activate

Windows

```bash
venv\Scripts\activate
```

Install Packages

```bash
pip install -r requirements.txt
```

Run FastAPI

```bash
python -m uvicorn app:app --reload
```

Runs on

```
http://127.0.0.1:8000
```

Swagger Documentation

```
http://127.0.0.1:8000/docs
```

---

## API Endpoints

### Upload Resume

```
POST /upload
```

Body

```
multipart/form-data

resume : PDF
```

Response

```json
{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "skills": [
        "React",
        "Node.js",
        "MongoDB"
    ],
    "education": [
        "B.Tech"
    ],
    "experience": [
        "Software Developer Intern"
    ],
    "resumeScore": 90,
    "wordCount": 486,
    "level": "Junior",
    "missingSections": [
        "Certifications"
    ]
}
```

---

## Workflow

```
React
    │
    ▼
Upload Resume
    │
    ▼
Node.js Backend
    │
    ▼
Save PDF Temporarily
    │
    ▼
Python FastAPI
    │
    ▼
Extract Resume Data
    │
    ▼
Calculate ATS Score
    │
    ▼
Return JSON
    │
    ▼
React Dashboard
```

---

## Current Functionality

- PDF Upload
- Resume Parsing
- Name Extraction
- Email Extraction
- Phone Extraction
- Skills Detection
- Education Detection
- Experience Detection
- Resume Score Calculation
- Missing Sections Detection
- Experience Level Detection
- Word Count Calculation

---
