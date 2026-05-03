// App Component - Main parent component that holds all state
import { useState } from "react";
import Header from "./components/Header";
import StudentTable from "./components/StudentTable";
import AddStudentForm from "./components/AddStudentForm";
import "./App.css";

function App() {
  // Main state - array of student objects
  // Each student has: { name: "string", score: number }
  const [students, setStudents] = useState([
    { name: "John Doe", score: 85 },
    { name: "Jane Smith", score: 35 },
    { name: "Michael Johnson", score: 72 },
    { name: "Emily Davis", score: 28 },
    { name: "William Brown", score: 91 },
  ]);

  // Function to update a student's score
  // We create a NEW array (don't mutate the original)
  const handleScoreChange = (index, newScore) => {
    const updatedStudents = students.map((student, i) => {
      if (i === index) {
        // Return a new object with updated score
        return { ...student, score: Number(newScore) };
      }
      return student; // Keep other students unchanged
    });
    setStudents(updatedStudents);
  };

  // Function to add a new student
  // We use spread operator to create a new array with the new student added
  const handleAddStudent = (newStudent) => {
    setStudents([...students, newStudent]);
  };

  return (
    <div className="app">
      <Header />
      <div className="container">
        <StudentTable students={students} onScoreChange={handleScoreChange} />
        <AddStudentForm onAddStudent={handleAddStudent} />
      </div>
    </div>
  );
}

export default App;
