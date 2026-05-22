import { useState } from "react";

export default function Experience() {
  const [isEditing, setIsEditing] = useState(true);

  const [info, setInfo] = useState({
    companyName: "",
    positionTitle: "",
    responsibilities: "",
    dateFrom: "",
    dateTo: "",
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
        <h2>Practical Experience</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setIsEditing(false);
          }}
        >
          <label>
            Company Name:
            <input
              type="text"
              name="companyName"
              value={info.companyName}
              onChange={handleChange}
            />
          </label>

          <label>
            Position Title:
            <input
              type="text"
              name="positionTitle"
              value={info.positionTitle}
              onChange={handleChange}
            />
          </label>

          <label>
            Main Responsibilities:
            <textarea
              name="responsibilities"
              rows="4"
              value={info.responsibilities}
              onChange={handleChange}
            />
          </label>

          <label>
            Start Date:
            <input
              type="text"
              name="dateFrom"
              placeholder="e.g., Feb 2024"
              value={info.dateFrom}
              onChange={handleChange}
            />
          </label>

          <label>
            End Date:
            <input
              type="text"
              name="dateTo"
              placeholder="e.g., May 2024 or Present"
              value={info.dateTo}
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
      <h2>Practical Experience</h2>
      <p>
        <strong>Company Name:</strong> {info.companyName}
      </p>
      <p>
        <strong>Position Title:</strong> {info.positionTitle}
      </p>
      <p>
        <strong>Responsibilities:</strong> {info.responsibilities}
      </p>
      <p>
        <strong>Duration:</strong> {info.dateFrom} to {info.dateTo}
      </p>
      <button onClick={() => setIsEditing(true)}>Edit Section</button>
    </section>
  );
}