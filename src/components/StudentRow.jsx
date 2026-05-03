// StudentRow Component - Displays a single student's data in a table row
// Props: student (object), index (number), onScoreChange (function)
function StudentRow({ student, index, onScoreChange }) {
  return (
    <tr>
      <td>{index + 1}</td>
      <td>{student.name || "John Doe"}</td>
      <td>
        <input
          type="number"
          value={student.score}
          onChange={(e) => onScoreChange(index, e.target.value)}
          className="score-input"
          min="0"
          max="100"
        />
      </td>
      <td className={student.score >= 40 ? "pass" : "fail"}>
        {student.score >= 40 ? "Pass ✅" : "Fail ❌"}
      </td>
    </tr>
  );
}

export default StudentRow;
