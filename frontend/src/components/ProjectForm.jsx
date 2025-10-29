import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import API from "../services/api";

// ✅ Validation Schema using Yup
const schema = yup.object().shape({
  title: yup.string().required("Project title is required").min(3, "Title must be at least 3 characters"),
  description: yup.string().max(500, "Description cannot exceed 500 characters"),
  status: yup.string().oneOf(["active", "completed"]).required("Status is required"),
});


function ProjectForm({ project, onSuccess }) {
  // ✅ React Hook Form setup
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: "",
      description: "",
      status: "active",
    },
  });

  // ✅ Populate form when editing
  useEffect(() => {
    if (project) {
      reset({
        title: project.title,
        description: project.description,
        status: project.status,
      });
    } else {
      reset({
        title: "",
        description: "",
        status: "active",
      });
    }
  }, [project, reset]);

  // ✅ Handle Submit
  const onSubmit = async (data) => {
    try {
      if (project) {
        await API.put(`/projects/${project._id}`, data);
      } else {
        await API.post("/projects", data);
      }
      onSuccess();
      reset({ title: "", description: "", status: "active" });
    } catch (err) {
      alert(err.response?.data?.message || "Error saving project");
    }
  };

  // ✅ Handle Delete
  const handleDelete = async () => {
    if (!project) return;
    if (window.confirm("Are you sure you want to delete this project?")) {
      try {
        await API.delete(`/projects/${project._id}`);
        onSuccess();
      } catch (err) {
        alert(err.response?.data?.message || "Error deleting project");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      {/* Title */}
      <div className="mb-3">
        <label className="form-label fw-semibold">Project Title</label>
        <input
          type="text"
          {...register("title")}
          className={`form-control ${errors.title ? "is-invalid" : ""}`}
          placeholder="Enter project title"
        />
        {errors.title && (
          <div className="invalid-feedback">{errors.title.message}</div>
        )}
      </div>

      {/* Description */}
      <div className="mb-3">
        <label className="form-label fw-semibold">Description</label>
        <textarea
          {...register("description")}
          className={`form-control ${errors.description ? "is-invalid" : ""}`}
          placeholder="Enter project description"
        ></textarea>
        {errors.description && (
          <div className="invalid-feedback">{errors.description.message}</div>
        )}
      </div>

      {/* Status */}
      <div className="mb-3">
        <label className="form-label fw-semibold">Status</label>
        <select
          {...register("status")}
          className={`form-select ${errors.status ? "is-invalid" : ""}`}
        >
          <option value="active">Active</option>
          <option value="completed">Completed</option>
        </select>
        {errors.status && (
          <div className="invalid-feedback">{errors.status.message}</div>
        )}
      </div>

      {/* Buttons */}
      <div className="text-end">
        <button type="submit" className="btn btn-primary me-2" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : project ? "Update" : "Create"}
        </button>
        {project && (
          <button
            type="button"
            onClick={handleDelete}
            className="btn btn-danger"
            disabled={isSubmitting}
          >
            Delete
          </button>
        )}
      </div>
    </form>
  );
}

export default ProjectForm;
