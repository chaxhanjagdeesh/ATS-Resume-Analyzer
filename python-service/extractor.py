import re

# ---------- Email ----------
def extract_email(text):
    match = re.search(r'[\w\.-]+@[\w\.-]+\.\w+', text)

    if match:
        return match.group()

    return ""


# ---------- Phone ----------
def extract_phone(text):

    match = re.search(r'(\+?\d[\d\s\-]{8,15}\d)', text)

    if match:
        return match.group()

    return ""


# ---------- Name ----------
def extract_name(text):

    lines = text.split("\n")

    for line in lines:

        line = line.strip()

        if line != "":
            return line

    return ""


# ---------- Skills ----------
def extract_skills(text):

    skills_db = [

        "Python",
        "Java",
        "C",
        "C++",
        "JavaScript",
        "TypeScript",
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "MySQL",
        "PostgreSQL",
        "Docker",
        "AWS",
        "Git",
        "HTML",
        "CSS",
        "Bootstrap",
        "PHP",
        "Laravel",
        "FastAPI",
        "REST API"

    ]

    found = []

    lower_text = text.lower()

    for skill in skills_db:

        if skill.lower() in lower_text:
            found.append(skill)

    return found


def extract_education(text):

    degrees = [
        "B.Tech",
        "B.E",
        "BCA",
        "MCA",
        "MBA",
        "B.Sc",
        "M.Tech",
        "M.Sc",
        "PhD"
    ]

    found = []

    for degree in degrees:
        if degree.lower() in text.lower():
            found.append(degree)

    return found


# ---------- Experience ----------
def extract_experience(text):

    experience = []

    keywords = [
        "intern",
        "developer",
        "engineer",
        "software",
        "manager"
    ]

    for line in text.split("\n"):

        for keyword in keywords:

            if keyword in line.lower():

                experience.append(line.strip())

                break

    return experience