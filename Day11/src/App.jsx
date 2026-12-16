import { useState } from "react";
import Header from "./components/Header";
import RegistrationForm from "./components/RegistrationForm";
import StudentRecords from "./components/StudentRecords";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);

  function addStudent(student) {
    setStudents((previousStudents) => [
      ...previousStudents,
      student,
    ]);
  }

  function deleteStudent(id) {
    setStudents((previousStudents) =>
      previousStudents.filter((student) => student.id !== id)
    );
  }

  return (
    <div className="app">
      <Header />

      <main className="main-container">
        <RegistrationForm addStudent={addStudent} />

        <StudentRecords
          students={students}
          deleteStudent={deleteStudent}
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;