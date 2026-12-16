import StudentCard from "./StudentCard";

function Home() {
  const students = [
    {
      rollNo: 101,
      name: "Aditi Patil",
      department: "CSE",
      marks: 85,
    },
    {
      rollNo: 102,
      name: "Rahul Sharma",
      department: "IT",
      marks: 78,
    },
    {
      rollNo: 103,
      name: "Sneha Jadhav",
      department: "CSE",
      marks: 92,
    },
    {
      rollNo: 104,
      name: "Rohan Deshmukh",
      department: "ENTC",
      marks: 81,
    },
    {
      rollNo: 105,
      name: "Priya Shinde",
      department: "IT",
      marks: 88,
    },
    {
      rollNo: 106,
      name: "Arjun Mehta",
      department: "Mechanical",
      marks: 35,
    },
  ];

  return (
    <main className="main-content">
      <section id="home" className="welcome">
        <h2>Welcome to Student Profile Dashboard</h2>
        <p>
          A React application demonstrating functional
          components, JSX, props and component reusability.
        </p>
      </section>

      <section className="summary">
        <div className="summary-card">
          <h3>Total Students</h3>
          <h2>{students.length}</h2>
        </div>

        <div className="summary-card">
          <h3>Passed Students</h3>
          <h2>
            {students.filter((student) => student.marks >= 40).length}
          </h2>
        </div>

        <div className="summary-card">
          <h3>Average Marks</h3>
          <h2>
            {(
              students.reduce(
                (total, student) => total + student.marks,
                0
              ) / students.length
            ).toFixed(2)}
          </h2>
        </div>
      </section>

      <section id="students">
        <h2 className="section-title">Student Profiles</h2>

        <div className="student-grid">
          {students.map((student) => (
            <StudentCard
              key={student.rollNo}
              rollNo={student.rollNo}
              name={student.name}
              department={student.department}
              marks={student.marks}
            />
          ))}
        </div>
      </section>

      <section id="about" className="about">
        <h2>About This Project</h2>
        <p>
          This project is developed as part of Day 10 of the
          TechnoSignia Java Full Stack Development Internship.
          It demonstrates React components, JSX, props,
          array methods and reusable user interface design.
        </p>
      </section>
    </main>
  );
}

export default Home;