import { Link } from "react-router-dom";
import students from "../studentsData";

function Students() {
  return (
    <div className="page">
      <h1>Student Records</h1>

      <p className="subtitle">
        Total Students: {students.length}
      </p>

      <div className="card-grid">
        {students.map((student) => (
          <div className="card student-card" key={student.id}>
            <div className="avatar">
              {student.name
                .split(" ")
                .map((word) => word[0])
                .join("")}
            </div>

            <h2>{student.name}</h2>

            <p>Roll No: {student.id}</p>
            <p>{student.course}</p>
            <p>{student.year}</p>

            <Link
              to={`/students/${student.id}`}
              className="btn"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Students;