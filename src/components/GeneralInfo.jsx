import { useState } from "react";

export default function GeneralInfo() {
  const [isEditing, setIsEditing] = useState(true);

  const [info, setInfo] = useState({
    name: "",
    email: "",
    phone: "",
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
        <h2>General Information</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setIsEditing(false);
          }}
        >
          <label>
            Full Name:
            <input
              type="text"
              name="name"
              value={info.name}
              onChange={handleChange}
            />
          </label>

          <label>
            Email Address:
            <input
              type="email"
              name="email"
              value={info.email}
              onChange={handleChange}
            />
          </label>

          <label>
            Phone Number:
            <input
              type="tel"
              name="phone"
              value={info.phone}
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
      <h2>General Information</h2>
      <p>
        <strong>Name:</strong> {info.name}
      </p>
      <p>
        <strong>Email:</strong> {info.email}
      </p>
      <p>
        <strong>Phone:</strong> {info.phone}
      </p>
      <button onClick={() => setIsEditing(true)}>Edit Section</button>
    </section>
  );
}
