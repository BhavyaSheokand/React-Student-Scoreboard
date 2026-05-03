// AddStudentForm Component - Form to add a new student
// Props: onAddStudent (function)
import { useState } from "react";

function AddStudentForm({ onAddStudent }) {
  // Local state for form inputs
  const [name, setName] = useState("");
  const [score, setScore] = useState("");

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload

    // Basic validation - don't add if name is empty
    if (name.trim() === "") {
      alert("Please enter a student name!");
      return;
    }

    // Call the parent function to add the student
    onAddStudent({
      name: name.trim(),
      score: Number(score) || 0, // Convert to number, default to 0
    });

    // Clear the form after adding
    setName("");
    setScore("");
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h2>Add New Student</h2>
      <div className="form-group">
        <input
          type="text"
          placeholder="e.g., John Doe"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="form-input"
        />
        <input
          type="number"
          placeholder="Score (0-100)"
          value={score}
          onChange={(e) => setScore(e.target.value)}
          className="form-input"
          min="0"
          max="100"
        />
        <button type="submit" className="add-btn">
          Add Student
        </button>
      </div>
    </form>
  );
}

export default AddStudentForm;
