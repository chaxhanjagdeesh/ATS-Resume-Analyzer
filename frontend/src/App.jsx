import "./App.css";
import api from "../services/api";
import { useEffect, useState } from "react";

function App() {
  const [file, setFile] = useState(null);
const [analysis, setAnalysis] = useState(null);
  const uploadResume = async () => {
    if (!file) {
      alert("Select a PDF first");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const response = await api.post("/upload", formData);
      setAnalysis(response.data);
      
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <nav className="navbar">
        <h2>ATS Resume Analyzer</h2>
      </nav>

      <section className="hero">
        <div className="left">
          <h1>
            Analyze your <span>Resume</span> in Seconds
          </h1>

          <p>
            Upload your resume and instantly receive skill extraction,
            experience detection, resume score, missing sections and AI-powered
            insights.
          </p>

          <div className="buttons">
           <div className="upload-box">
  <input
    id="resume-upload"
    type="file"
    accept=".pdf"
    onChange={(e) => setFile(e.target.files[0])}
    hidden
  />

  <label htmlFor="resume-upload" className="upload-btn">
    <div className="upload-icon">📄</div>

    <div className="upload-text">
      <h3>{file ? file.name : "Choose Resume"}</h3>
      <p>PDF only • Max 5 MB</p>
    </div>
  </label>
</div>
             <button onClick={uploadResume} className="secondary">
              Process
            </button>
          </div>
        </div>

        <div className="right">

  {analysis && (

    <div className="card">
      <div className="section">
        <p><strong>Name:</strong> {analysis.name}</p>

        <p><strong>Email:</strong> {analysis.email}</p>

        <p><strong>Phone:</strong> {analysis.phone}</p>
<br />
      </div>
      <div className="card-header">
        <h3>Resume Analysis</h3>
        <span className="status">Analyzed</span>
      </div>

      <div className="score-circle">
        <div className="score-number">
          {analysis.resumeScore}
        </div>
      </div>
      <div className="progress-group">
        <div className="progress-item">
          <span>Resume Score</span>
          <progress
            value={analysis.resumeScore}
            max="100"
          ></progress>
          <small>{analysis.resumeScore}%</small>
        </div>
        <div className="progress-item">
          <span>Word Count</span>
          <progress
            value={Math.min(analysis.wordCount, 100)}
            max="100"
          ></progress>
          <small>{analysis.wordCount}</small>
        </div>
        <div className="progress-item">
          <span>Skills Found</span>
          <progress
            value={analysis.skills.length}
            max="20"
          ></progress>
          <small>{analysis.skills.length}</small>
        </div>
      </div>
      <div className="info-grid">
        <div className="info-box">
          <h4>Level</h4>
          <p>{analysis.level}</p>
        </div>
        <div className="info-box">
          <h4>Words</h4>
          <p>{analysis.wordCount}</p>
        </div>
        <div className="info-box">
          <h4>Skills</h4>
          <p>{analysis.skills.length}</p>
        </div>
        <div className="info-box">
          <h4>Education</h4>
          <p>{analysis.education.length}</p>
        </div>
      </div>
      <div className="section">
        <h4>Detected Skills</h4>
        <div className="chips">
          {analysis.skills.map((skill, index) => (
            <span key={index}>
              {skill}
            </span>
          ))}
        </div>
      </div>
      <div className="section">
        <h4>Education</h4>
        <div className="chips">
          {analysis.education.map((edu, index) => (
            <span key={index}>
              {edu}
            </span>
          ))}
        </div>
      </div>
      <div className="section">
        <h4>Experience</h4>
        {analysis.experience.map((exp, index) => (
          <p key={index}>
            • {exp}
          </p>
        ))}
      </div>
      <div className="section">
        <h4>Missing Sections</h4>
        <div className="warning">
          {analysis.missingSections.map((item, index) => (
            <span key={index}>
              ⚠ {item}
            </span>
          ))}
        </div>
      </div>
    </div>

  )}

</div>
      </section>
      <section>
        <br />
      </section>
    </>
  );
}

export default App;
