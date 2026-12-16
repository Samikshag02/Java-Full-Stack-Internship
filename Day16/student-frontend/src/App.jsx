import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [course, setCourse] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStudents = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "http://localhost:8080/api/students"
      );

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const data = await response.json();
      setStudents(data);
    } catch (err) {
      setError("Unable to connect to backend: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void Promise.resolve()
      .then(() => fetchStudents())
      .catch(() => {});
  }, []);

  const courses = [...new Set(students.map((s) => s.course))];

  const filteredStudents = students.filter((student) => {
    const keyword = search.toLowerCase();

    const matchesSearch =
      student.name.toLowerCase().includes(keyword) ||
      student.city.toLowerCase().includes(keyword) ||
      student.course.toLowerCase().includes(keyword);

    const matchesCourse =
      course === "All" || student.course === course;

    return matchesSearch && matchesCourse;
  });

  return (
    <div className="app">
      <header className="header">
        <h1>Student Management System</h1>
        <p>React Frontend & Spring Boot Backend</p>
      </header>

      <main className="container">
        <div className="statistics">
          <div className="stat-card">
            <h3>Total Students</h3>
            <h2>{students.length}</h2>
          </div>

          <div className="stat-card">
            <h3>Total Courses</h3>
            <h2>{courses.length}</h2>
          </div>

          <div className="stat-card">
            <h3>Backend Status</h3>

            {loading ? (
              <span className="status pending">Connecting</span>
            ) : error ? (
              <span className="status offline">Disconnected</span>
            ) : (
              <span className="status online">Connected</span>
            )}
          </div>
        </div>

        <section className="student-section">
          <div className="section-header">
            <h2>Student Records</h2>

            <button onClick={fetchStudents} disabled={loading}>
              {loading ? "Loading..." : "Refresh Data"}
            </button>
          </div>

          <div className="filters">
            <input
              type="text"
              placeholder="Search by name, city or course..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search students"
            />

            <select
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              aria-label="Filter by course"
            >
              <option value="All">All Courses</option>

              {courses.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {loading ? (
            <p className="message">Loading student records...</p>
          ) : error ? (
            <p className="error-message">{error}</p>
          ) : (
            <>
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Student Name</th>
                      <th>Course</th>
                      <th>City</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredStudents.length > 0 ? (
                      filteredStudents.map((student) => (
                        <tr key={student.id}>
                          <td>{student.id}</td>
                          <td>{student.name}</td>
                          <td>{student.course}</td>
                          <td>{student.city}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" className="message">
                          No students found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <p className="record-count">
                Showing {filteredStudents.length} of{" "}
                {students.length} student records
              </p>
            </>
          )}
        </section>

        <div className="api-info">
          <h3>Backend API</h3>
          <p>http://localhost:8080/api/students</p>
          <p>Request Method: GET | Response Format: JSON</p>
        </div>
      </main>

      <footer>
        Technosignia Internship 2026 | Day 16
        <p>Developed by Samiksha Vinod Gaikwad</p>
      </footer>
    </div>
  );
}

export default App;