// StudentTable Component - Renders the full table of students
// Props: students (array), onScoreChange (function)
import StudentRow from "./StudentRow";

function StudentTable({ students, onScoreChange }) {
  // If no students exist, show a message
  if (students.length === 0) {
    return <p className="no-students">No students added yet. Add one below!</p>;
  }

  return (
    <table className="student-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Name</th>
          <th>Score</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {/* Loop through each student and render a StudentRow */}
        {students.map((student, index) => (
          <StudentRow
            key={index}
            student={student}
            index={index}
            onScoreChange={onScoreChange}
          />
        ))}
      </tbody>
    </table>
  );
}

export default StudentTable;
