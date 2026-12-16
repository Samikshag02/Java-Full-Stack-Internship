import { useState } from "react";

function RegistrationForm({ addStudent }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!name.trim() || !email.trim() || !course) {
      setError("Please fill in all the fields.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    const student = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: email.trim(),
      course: course,
    };

    addStudent(student);

    setSuccess("Student registered successfully!");

    setName("");
    setEmail("");
    setCourse("");
  }

  return (
    <section className="form-container">
      <h2>Student Registration Form</h2>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="name">Student Name</label>

          <input
            id="name"
            type="text"
            placeholder="Enter student name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>

          <input
            id="email"
            type="email"
            placeholder="Enter email address"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="course">Select Course</label>

          <select
            id="course"
            value={course}
            onChange={(event) => setCourse(event.target.value)}
          >
            <option value="">Select a course</option>
            <option value="Computer Science">
              Computer Science
            </option>
            <option value="Information Technology">
              Information Technology
            </option>
            <option value="Mechanical Engineering">
              Mechanical Engineering
            </option>
            <option value="Civil Engineering">
              Civil Engineering
            </option>
            <option value="Electronics Engineering">
              Electronics Engineering
            </option>
          </select>
        </div>

        {error && <p className="error">{error}</p>}

        {success && <p className="success">{success}</p>}

        <button type="submit" className="register-btn">
          Register Student
        </button>
      </form>
    </section>
  );
}

export default RegistrationForm;