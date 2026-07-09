from fastapi import FastAPI
from pydantic import BaseModel
from pdf_parser import extract_text
from scorer import calculate_score
from scorer import missing_sections
from scorer import experience_level
from scorer import word_count
from extractor import extract_email
from extractor import extract_phone
from extractor import extract_name
from extractor import extract_skills
from extractor import extract_education
from extractor import extract_experience

app = FastAPI()


class Resume(BaseModel):
    filePath: str


@app.get("/")
def home():
    return {
        "message": "Python API Running"
    }

@app.post("/analyze")
def analyze(resume: Resume):

    text = extract_text(resume.filePath)

    return {

        "name": extract_name(text),

        "email": extract_email(text),

        "phone": extract_phone(text),

        "skills": extract_skills(text),

        "education": extract_education(text),

        "experience": extract_experience(text),

        "resumeScore": calculate_score(text),

        "wordCount": word_count(text),

        "level": experience_level(
            extract_experience(text)
        ),

        "missingSections": missing_sections(text)

    }