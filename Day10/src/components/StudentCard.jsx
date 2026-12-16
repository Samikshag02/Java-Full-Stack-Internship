function StudentCard({ name, department, rollNo, marks }) {
  const status = marks >= 40 ? "Passed" : "Failed";

  const initials = name
    .split(" ")
    .map((word) => word[0])
    .join("");

  return (
    <div className="student-card">
      <div className="avatar">{initials}</div>

      <h3>{name}</h3>

      <p><strong>Roll No:</strong> {rollNo}</p>
      <p><strong>Department:</strong> {department}</p>
      <p><strong>Marks:</strong> {marks}/100</p>

      <span className={marks >= 40 ? "pass" : "fail"}>
        {status}
      </span>
    </div>
  );
}

export default StudentCard;