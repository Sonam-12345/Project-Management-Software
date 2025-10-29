import React, { useState, useEffect } from "react";
import API from "../services/api";
import ProjectForm from "./ProjectForm";
import Layout from "./layout/Layout";
import { useNavigate } from "react-router-dom";

function Dashboard({ onLogout }) {
  const [projects, setProjects] = useState([]);
  const [editingProject, setEditingProject] = useState(null);
  const [loadingProjects, setLoadingProjects] = useState(false);

  const [filterStatus, setFilterStatus] = useState("");
  const [isMyProject, setIsMyProject] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const navigate = useNavigate();

  // ✅ Fetch Projects
  const fetchProjects = async () => {
    setLoadingProjects(true);
    try {
      const res = await API.get("/projects", {
        params: {
          status: filterStatus || undefined,
          type: isMyProject ? "true" : "false",
          page,
          limit: 5,
        },
      });
      console.log("projexts",res.data);
      
      setProjects(res.data.projects);
      setTotalPages(res.data.pages);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        window.location.reload();
      } else {
        alert(err.response?.data?.message || "Error fetching projects");
      }
    } finally {
      setLoadingProjects(false);
    }
  };

  // 🔁 Refresh projects when filter or page changes
  useEffect(() => {
    fetchProjects();
  }, [page, filterStatus, isMyProject]);

  const handleSelectProject = (project) => {
    navigate(`/projects/${project._id}`); // Go to Project Detail
  };

  return (
    <Layout onLogout={onLogout}>
      {/* Project Add/Edit Section */}
      <div className="card m-3">
        <div className="card-header">
          <h5 className="text-primary">Add / Edit Project</h5>
        </div>
        <div className="card-body">
          <ProjectForm
            project={editingProject}
            onSuccess={() => {
              fetchProjects();
              setEditingProject(null);
            }}
          />
        </div>
      </div>

      {/* Project List Section */}
      <div className="card m-3">
        <div className="card-header">
          <h5 className="text-primary">Project List</h5>
        </div>
        <div className="card-body">
          <div className="filter mb-3">
            <label>Filter By Status:</label>
            <select
              className="form-control"
              value={filterStatus}
              onChange={(e) => {
                setFilterStatus(e.target.value);
                setPage(1);
              }}
            >
              <option value="">All</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
            </select>

            <div className="form-check mt-3">
              <input
                className="form-check-input"
                type="radio"
                name="projectFilter"
                id="myProject"
                checked={isMyProject}
                onChange={() => setIsMyProject(true)}
              />
              <label className="form-check-label" htmlFor="myProject">
                My Projects
              </label>
            </div>

            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="projectFilter"
                id="allProject"
                checked={!isMyProject}
                onChange={() => setIsMyProject(false)}
              />
              <label className="form-check-label" htmlFor="allProject">
                All Projects
              </label>
            </div>
          </div>

          {/* Project List Display */}
          {loadingProjects ? (
            <div className="text-center my-4">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-2">Loading projects...</p>
            </div>
          ) : projects.length === 0 ? (
            <div className="alert alert-info text-center" role="alert">
              No projects found. Add one above.
            </div>
          ) : (
            <div className="row">
              {projects.map((p) => (
                <div key={p._id} className="col-md-4 mb-4">
                  <div className="card shadow-sm">
                    <div
                      className="card-body"
                      onClick={() => handleSelectProject(p)}
                      style={{ cursor: "pointer" }}
                    >
                      <h5 className="card-title text-primary">{p.title}</h5>
                      <p className="card-text text-muted">{p.description}</p>
                      <span
                        className={`badge ${
                          p.status === "Completed"
                            ? "bg-success"
                            : p.status === "In Progress"
                            ? "bg-warning text-dark"
                            : "bg-secondary"
                        }`}
                      >
                        {p.status}
                      </span>
                    </div>
                    <div className="card-footer bg-transparent border-0 text-end">
                      <button
                        className="btn btn-sm btn-outline-warning"
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingProject(p);
                        }}
                      >
                        <i className="bi bi-pencil-square"></i> Edit
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pagination */}
        <div className="card-footer">
          <nav className="d-flex justify-content-center">
            <ul className="pagination mb-0">
              <li className={`page-item ${page <= 1 ? "disabled" : ""}`}>
                <button
                  className="page-link"
                  onClick={() => setPage((p) => Math.max(p - 1, 1))}
                >
                  Previous
                </button>
              </li>
              <li className="page-item disabled">
                <span className="page-link bg-light text-dark">
                  Page {page} of {totalPages}
                </span>
              </li>
              <li
                className={`page-item ${page >= totalPages ? "disabled" : ""}`}
              >
                <button
                  className="page-link"
                  onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                >
                  Next
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;
