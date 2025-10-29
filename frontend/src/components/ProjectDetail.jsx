import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import Layout from "./layout/Layout";
import TaskForm from "./TaskForm";

function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [taskFilterStatus, setTaskFilterStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const [isAddTask, setIsAddTask] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  // ✅ Fetch Project & Tasks
  const fetchProjectDetail = async (status = taskFilterStatus) => {
    setLoading(true);
    try {
      const res = await API.get(`/projects/${id}`, {
        params: { status: status || undefined },
      });
      setProject(res.data.project);
      setTasks(res.data.tasks);
    } catch (err) {
      alert(err.response?.data?.message || "Error fetching project details");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Initial + Filter Change Fetch
  useEffect(() => {
    fetchProjectDetail();
  }, [taskFilterStatus]);

  // ✅ Handlers
  const handleAddNew = () => {
    setSelectedTask(null);
    setIsAddTask(true);
  };

  const handleCancel = () => {
    setSelectedTask(null);
    setIsAddTask(false);
  };

  const handleTaskEdit = (task) => {
    setSelectedTask(task);
    setIsAddTask(true);
  };

  if (!project) {
    return (
      <Layout>
        <div className="text-center my-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p>Loading project details...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container my-4">
        <button
          className="btn btn-outline-secondary mb-3"
          onClick={() => navigate("/dashboard")}
        >
          ← Back to Dashboard
        </button>

        <div className="card shadow-sm">
          <div className="card-header bg-primary text-white">
            <h5 className="mb-0">{project.title}</h5>
          </div>
          <div className="card-body">
            <p>{project.description}</p>
            <span
              className={`badge ${
                project.status === "Completed"
                  ? "bg-success"
                  : project.status === "In Progress"
                  ? "bg-warning text-dark"
                  : "bg-secondary"
              }`}
            >
              {project.status}
            </span>
          </div>
        </div>

        <div className="card mt-4">
          <div className="card-header d-flex justify-content-between align-items-center">
            <h5 className="text-primary mb-0">Tasks</h5>
            <div>
              {!isAddTask ? (
                <button className="btn btn-success" onClick={handleAddNew}>
                  + Add Task
                </button>
              ) : (
                <button className="btn btn-warning" onClick={handleCancel}>
                  Cancel
                </button>
              )}
            </div>
          </div>

          <div className="card-body">
            {isAddTask && (
              <div className="mb-4 border rounded p-3 bg-light">
                <TaskForm
                  task={selectedTask}
                  projectId={project._id}
                  onSuccess={() => {
                    fetchProjectDetail();
                    handleCancel();
                  }}
                />
              </div>
            )}

            <div className="filter mb-3">
              <label className="form-label">Filter Tasks by Status:</label>
              <select
                className="form-control"
                value={taskFilterStatus}
                onChange={(e) => setTaskFilterStatus(e.target.value)}
              >
                <option value="">All</option>
                <option value="todo">Todo</option>
                <option value="in-progress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </div>

            {loading ? (
              <div className="text-center my-4">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : tasks.length === 0 ? (
              <div className="alert alert-info text-center">
                No tasks found for this project.
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-bordered table-hover align-middle shadow-sm">
                  <thead className="table-primary">
                    <tr>
                      <th>Title</th>
                      <th>Description</th>
                      <th>Status</th>
                      <th>Due Date</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tasks.map((task) => (
                      <tr key={task._id}>
                        <td>{task.title}</td>
                        <td>{task.description}</td>
                        <td>
                          <span
                            className={`badge ${
                              task.status === "done"
                                ? "bg-success"
                                : task.status === "in-progress"
                                ? "bg-warning text-dark"
                                : "bg-secondary"
                            }`}
                          >
                            {task.status}
                          </span>
                        </td>
                        <td>
                          {task.dueDate
                            ? new Date(task.dueDate).toLocaleDateString()
                            : "—"}
                        </td>
                        <td>
                          <button
                            className="btn btn-info me-2"
                            onClick={() => handleTaskEdit(task)}
                          >
                            Edit
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default ProjectDetail;
