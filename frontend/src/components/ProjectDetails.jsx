import React, { useEffect, useState } from "react";
import API from "../services/api";

function ProjectDetails({ projectId }) {
  const [tasks, setTasks] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    fetchTasks();
  }, [statusFilter]);

  const fetchTasks = async () => {
    const res = await API.get("/tasks", {
      params: { project: projectId, status: statusFilter },
    });
    setTasks(res.data);
  };

  return (
    <div className="p-4">
      <h2 className="text-xl mb-4">Tasks</h2>
      <select
        onChange={(e) => setStatusFilter(e.target.value)}
        className="mb-4 border p-2"
      >
        <option value="">All</option>
        <option value="todo">Todo</option>
        <option value="in-progress">In Progress</option>
        <option value="done">Done</option>
      </select>
      <ul>
        {tasks.map((t) => (
          <li key={t._id} className="border p-2 mb-2">
            <h3>{t.title}</h3>
            <p>{t.description}</p>
            <p>Status: {t.status}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProjectDetails;
