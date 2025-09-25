import React, { useState } from "react";

export default function ToDoList() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  const handleInputChange = (event) => setNewTask(event.target.value);

  const addTask = () => {
    const t = newTask.trim();
    if (!t) return;
    setTasks((prev) => [...prev, t]);
    setNewTask("");
  };

  const deleteTask = (index) => {
    setTasks((prev) => prev.filter((_, i) => i !== index));
  };

  const moveTaskUp = (index) => {
    if (index > 0) {
      const updated = [...tasks];
      [updated[index - 1], updated[index]] = [updated[index], updated[index - 1]];
      setTasks(updated);
    }
  };

  const moveTaskDown = (index) => {
    if (index < tasks.length - 1) {
      const updated = [...tasks];
      [updated[index + 1], updated[index]] = [updated[index], updated[index + 1]];
      setTasks(updated);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") addTask();
  };

  return (
    <div className="todo-list">
      <h1>To-Do List</h1>
      <div>
        <input
          type="text"
          value={newTask}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder="Enter a new task"
          aria-label="New task"
        />
        <button
          type="button"
          className="add-task-button"
          onClick={addTask}
          aria-label="Add task"
        >
          Add Task
        </button>
      </div>

      <ol>
        {tasks.map((task, index) => (
          <li key={index}>
            <span className="text">{task}</span>

            <button
              type="button"
              className="delete-button"
              onClick={() => deleteTask(index)}
              aria-label={`Delete task ${index + 1}`}
            >
              Delete
            </button>

            <button
              type="button"
              className="move-button"
              onClick={() => moveTaskUp(index)}
              disabled={index === 0}
              aria-label={`Move task ${index + 1} up`}
              title={index === 0 ? "Already at the top" : "Move up"}
            >
              ↑
            </button>

            <button
              type="button"
              className="move-button"
              onClick={() => moveTaskDown(index)}
              disabled={index === tasks.length - 1}
              aria-label={`Move task ${index + 1} down`}
              title={index === tasks.length - 1 ? "Already at the bottom" : "Move down"}
            >
              ↓
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
