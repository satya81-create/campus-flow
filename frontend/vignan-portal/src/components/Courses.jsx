import { useState } from "react";
import { courseContent } from "../data/courseContent";

export default function Courses() {
  const subjects = Object.keys(courseContent);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);

  return (
    <div className="card" id="courses">
      <h2>Courses</h2>

      {/* Subjects */}
      <div className="subjects">
        {subjects.map((subj) => (
          <button
            key={subj}
            className={`subject-btn ${selectedSubject === subj ? "active" : ""}`}
            onClick={() => {
              setSelectedSubject(subj);
              setSelectedTopic(null); // reset topic when switching subject
            }}
          >
            {subj}
          </button>
        ))}
      </div>

      {/* Topics of selected subject */}
      {selectedSubject && (
        <div className="topics">
          {Object.keys(courseContent[selectedSubject]).map((topic) => (
            <button
              key={topic}
              className={`subject-btn ${selectedTopic === topic ? "active" : ""}`}
              onClick={() => setSelectedTopic(topic)}
            >
              {topic}
            </button>
          ))}
        </div>
      )}

      {/* Content of selected topic */}
      {selectedTopic && (
        <div className="subject-details">
          <h3>{selectedTopic}</h3>
          <p>{courseContent[selectedSubject][selectedTopic]}</p>
        </div>
      )}
    </div>
  );
}

