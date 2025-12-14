// AddTaskForm.jsx
import { useState } from "react";

function AddTaskForm({ addTask }) {
  // Local state for input field
  const [taskText, setTaskText] = useState("");

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // stop page reload

    // Prevent adding empty tasks
    if (taskText.trim() === "") {
      alert("Task cannot be empty!");
      return;
    }

    // Call parent function
    addTask(taskText);

    // Clear input box after adding
    setTaskText("");
  };

  return (
    <form onSubmit={handleSubmit} className="add-task-form">
      <input
        type="text"
        placeholder="Enter your task..."
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
        className="task-input"
      />

      <button type="submit" className="add-btn">
        Add Task
      </button>
    </form>
  );
}

export default AddTaskForm;
