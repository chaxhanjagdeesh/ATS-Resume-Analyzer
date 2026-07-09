def calculate_score(text):

    score = 0

    lower = text.lower()

    sections = {
        "summary": 10,
        "skills": 20,
        "education": 20,
        "experience": 20,
        "projects": 20,
        "certifications": 10
    }

    for section, marks in sections.items():

        if section in lower:
            score += marks

    return score


def missing_sections(text):

    lower = text.lower()

    required = [
        "summary",
        "skills",
        "education",
        "experience",
        "projects",
        "certifications"
    ]

    missing = []

    for section in required:

        if section not in lower:
            missing.append(section.title())

    return missing


def experience_level(experience):

    count = len(experience)

    if count == 0:
        return "Fresher"

    elif count == 1:
        return "Junior"

    elif count <= 3:
        return "Mid"

    else:
        return "Senior"


def word_count(text):

    return len(text.split())