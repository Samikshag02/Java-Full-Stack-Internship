import { useParams, Link } from "react-router-dom";
import students from "../studentsData";

function StudentDetails() {
  const { id } = useParams();

  const student = students.find(
    (student) => student.id === Number(id)
  );

  if (!student) {
    return (
      <div className="page not-found">
        <h1>Student Not Found</h1>

        <p>No student exists with the given ID.</p>

        <Link to="/students" className="btn">
          Back to Students
        </Link>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="details-card">
        <h1>Student Profile</h1>

        <div className="avatar">
          {student.name
            .split(" ")
            .map((word) => word[0])
            .join("")}
        </div>

        <h2>{student.name}</h2>

        <div className="details-list">
          <p><strong>Roll Number:</strong> {student.id}</p>
          <p><strong>Email:</strong> {student.email}</p>
          <p><strong>Course:</strong> {student.course}</p>
          <p><strong>Academic Year:</strong> {student.year}</p>
          <p><strong>Marks:</strong> {student.marks}</p>
        </div>

        <Link to="/students" className="btn">
          Back to Students
        </Link>
      </div>
    </div>
  );
}

export default StudentDetails;