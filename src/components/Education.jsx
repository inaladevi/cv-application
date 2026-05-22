import { useState } from "react";

export default function Education() {
  const [isEditing, setIsEditing] = useState(true);

  const [info, setInfo] = useState({
    schoolName: "",
    titleOfStudy: "",
    dateOfStudy: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setInfo({
      ...info,
      [name]: value,
    });
  }

  if (isEditing) {
    return (
      <section className="cv-section">
        <h2>Educational Experience</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setIsEditing(false);
          }}
        >
          <label>
            School Name:
            <input
              type="text"
              name="schoolName"
              value={info.schoolName}
              onChange={handleChange}
            />
          </label>

          <label>
            Title of Study (Degree/Major):
            <input
              type="text"
              name="titleOfStudy"
              value={info.titleOfStudy}
              onChange={handleChange}
            />
          </label>

          <label>
            Date of Study:
            <input
              type="text"
              name="dateOfStudy"
              placeholder="e.g., Aug 2020 - May 2024"
              value={info.dateOfStudy}
              onChange={handleChange}
            />
          </label>

          <button type="submit">Submit Section</button>
        </form>
      </section>
    );
  }

  return (
    <section className="cv-section preview-mode">
      <h2>Educational Experience</h2>
      <p>
        <strong>School Name:</strong> {info.schoolName}
      </p>
      <p>
        <strong>Title of Study:</strong> {info.titleOfStudy}
      </p>
      <p>
        <strong>Date of Study:</strong> {info.dateOfStudy}
      </p>
      <button onClick={() => setIsEditing(true)}>Edit Section</button>
    </section>
  );
}
