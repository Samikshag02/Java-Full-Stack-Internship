import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "/api/students";

const initialForm = {
  name: "",
  email: "",
  course: "",
  city: ""
};

function App() {

  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Fetch student records

  async function fetchStudents() {

    try {

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to fetch student records.");
      }

      const data = await response.json();

      setStudents(data);

    } catch (error) {

      setError(error.message);

    } finally {

      setLoading(false);

    }
  }

  useEffect(() => {
    let ignore = false;

    async function loadStudents() {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Unable to fetch student records.");
        }

        const data = await response.json();

        if (!ignore) {
          setStudents(data);
        }
      } catch (error) {
        if (!ignore) {
          setError(error.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    void loadStudents();

    return () => {
      ignore = true;
    };
  }, []);

  // Handle form input

  function handleChange(event) {

    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  // Add or update student

  async function handleSubmit(event) {

    event.preventDefault();

    setMessage("");
    setError("");

    const studentData = {
      name: form.name.trim(),
      email: form.email.trim(),
      course: form.course.trim(),
      city: form.city.trim()
    };

    if (Object.values(studentData).some((value) => !value)) {
      setError("Please fill in all fields.");
      return;
    }

    const isEditing = editingId !== null;

    const url = isEditing
      ? `${API_URL}/${editingId}`
      : API_URL;

    setSaving(true);

    try {

      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(studentData)
      });

      if (!response.ok) {
        throw new Error(
          "Unable to save student. Check the details and email."
        );
      }

      setMessage(
        isEditing
          ? "Student updated successfully!"
          : "Student added successfully!"
      );

      setForm(initialForm);
      setEditingId(null);

      await fetchStudents();

    } catch (error) {

      setError(error.message);

    } finally {

      setSaving(false);

    }
  }

  // Select student for editing

  function handleEdit(student) {

    setEditingId(student.id);

    setForm({
      name: student.name,
      email: student.email,
      course: student.course,
      city: student.city
    });

    setMessage("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  // Delete student

  async function handleDelete(id) {

    const confirmed = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmed) return;

    setMessage("");
    setError("");

    try {

      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Unable to delete student.");
      }

      if (editingId === id) {
        setEditingId(null);
        setForm(initialForm);
      }

      setMessage("Student deleted successfully!");

      await fetchStudents();

    } catch (error) {

      setError(error.message);

    }
  }

  // Cancel editing

  function handleCancel() {

    setEditingId(null);
    setForm(initialForm);
    setMessage("");
    setError("");
  }

  // Search student records

  const filteredStudents = students.filter((student) => {

    const searchText = search.toLowerCase();

    return [
      student.name,
      student.email,
      student.course,
      student.city
    ].some((value) =>
      String(value ?? "").toLowerCase().includes(searchText)
    );
  });

  const totalCourses = new Set(
    students.map((student) => student.course)
  ).size;

  const totalCities = new Set(
    students.map((student) => student.city)
  ).size;

  return (

    <div className="app">

      {/* Header */}

      <header className="dashboard-header">

        <div>
          <h1>Student Management System</h1>
          <p>Manage student information in one place</p>
        </div>

        <div className="header-label">
          Admin Dashboard
        </div>

      </header>

      <main className="dashboard-container">

        {/* Statistics */}

        <section className="stats-grid">

          <div className="stat-card">
            <span className="stat-icon">🎓</span>
            <div>
              <p>Total Students</p>
              <h2>{students.length}</h2>
            </div>
          </div>

          <div className="stat-card">
            <span className="stat-icon">📚</span>
            <div>
              <p>Total Courses</p>
              <h2>{totalCourses}</h2>
            </div>
          </div>

          <div className="stat-card">
            <span className="stat-icon">📍</span>
            <div>
              <p>Total Cities</p>
              <h2>{totalCities}</h2>
            </div>
          </div>

        </section>

        {/* Success and Error Messages */}

        {message && (
          <div className="success-message" role="status">
            {message}
          </div>
        )}

        {error && (
          <div className="error-message" role="alert">
            {error}
          </div>
        )}

        {/* Student Form */}

        <section className="form-card">

          <h2>
            {editingId !== null
              ? "Update Student Details"
              : "Add New Student"}
          </h2>

          <form onSubmit={handleSubmit}>

            <div className="form-grid">

              <div className="form-group">

                <label htmlFor="name">Full Name</label>

                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Enter student name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="form-group">

                <label htmlFor="email">Email Address</label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  value={form.email}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="form-group">

                <label htmlFor="course">Course</label>

                <input
                  id="course"
                  type="text"
                  name="course"
                  placeholder="Enter course name"
                  value={form.course}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="form-group">

                <label htmlFor="city">City</label>

                <input
                  id="city"
                  type="text"
                  name="city"
                  placeholder="Enter city"
                  value={form.city}
                  onChange={handleChange}
                  required
                />

              </div>

            </div>

            <div className="form-actions">

              <button
                type="submit"
                className="add-btn"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editingId !== null
                    ? "Update Student"
                    : "Add Student"}
              </button>

              {editingId !== null && (

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={handleCancel}
                >
                  Cancel
                </button>

              )}

            </div>

          </form>

        </section>

        {/* Student Records */}

        <section className="table-card">

          <div className="table-header">

            <div>
              <h2>Student Records</h2>
              <p>{filteredStudents.length} records displayed</p>
            </div>

            <input
              type="search"
              className="search-input"
              aria-label="Search students"
              placeholder="Search students..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />

          </div>

          <div className="table-wrapper">

            <table>

              <thead>
                <tr>
                  <th>ID</th>
                  <th>Student Name</th>
                  <th>Email</th>
                  <th>Course</th>
                  <th>City</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {loading ? (

                  <tr>
                    <td colSpan="6" className="empty-message">
                      Loading student records...
                    </td>
                  </tr>

                ) : filteredStudents.length === 0 ? (

                  <tr>
                    <td colSpan="6" className="empty-message">
                      No student records found.
                    </td>
                  </tr>

                ) : (

                  filteredStudents.map((student) => (

                    <tr key={student.id}>

                      <td>{student.id}</td>

                      <td className="student-name">
                        {student.name}
                      </td>

                      <td>{student.email}</td>
                      <td>{student.course}</td>
                      <td>{student.city}</td>

                      <td>

                        <div className="action-buttons">

                          <button
                            className="edit-btn"
                            onClick={() => handleEdit(student)}
                          >
                            Edit
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() => handleDelete(student.id)}
                            disabled={saving}
                          >
                            Delete
                          </button>

                        </div>

                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

        </section>

      </main>

      <footer className="dashboard-footer">

        <p>
          Student Management System |
          Technosignia Internship 2026 |
          Developed by Samiksha Gaikwad
        </p>

      </footer>

    </div>
  );
}

export default App;