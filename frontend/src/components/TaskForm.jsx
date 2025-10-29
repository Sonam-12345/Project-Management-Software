import React, { useState, useEffect } from "react";
import API from "../services/api";

function TaskForm({ task, projectId, onSuccess }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("todo");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
      setStatus(task.status);
      setDueDate(task.dueDate ? task.dueDate.split("T")[0] : "");
    } else {
      setTitle("");
      setDescription("");
      setStatus("todo");
      setDueDate("");
    }
  }, [task]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        title,
        description,
        status,
        dueDate,
        project: projectId,
      };
      if (task) {
        await API.put(`/tasks/${task._id}`, payload);
      } else {
        await API.post("/tasks", payload);
      }
      onSuccess();
      setTitle("");
      setDescription("");
      setStatus("todo");
      setDueDate("");
    } catch (err) {
      alert(err.response?.data?.message || "Error saving task");
    }
  };

  const handleDelete = async () => {
    console.log("delete");
    
    if (!task) return;
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        await API.delete(`/tasks/${task._id}`);
        onSuccess();
      } catch (err) {
        alert(err.response?.data?.message || "Error deleting task");
      }
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="form-control mb-2"
        required
      />
      <textarea
        placeholder="Task Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="form-control mb-2"
      />
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="form-control mb-2"
      >
        <option value="todo">Todo</option>
        <option value="in-progress">In Progress</option>
        <option value="done">Done</option>
      </select>
      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        className="form-control mb-2"
      />
      <div className="form-buttons">
        <button type="submit" className="btn btn-primary me-1">
          {task ? "Update" : "Create"}
        </button>
        {task && (
          <button
            type="button"
            onClick={handleDelete}
            className="btn btn-danger"
          >
            Delete
          </button>
        )}
      </div>
    </form>
  );
}

export default TaskForm;
