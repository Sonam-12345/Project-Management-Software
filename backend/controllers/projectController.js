const Project = require("../models/Project");
const Task = require("../models/Task");

module.exports.createProject = async (req, res) => {
  console.log(req.body, req.user._id);

  const { title, description, status } = req.body;
  try {
    const project = await Project.create({
      title,
      description,
      status,
      user: req.user._id,
    });
    res.json(project);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// GET /projects?status=active&page=1&limit=10
module.exports.getProjects = async (req, res) => {
  try {
    let { status, type, page = 1, limit = 10 } = req.query;

    // Convert query params to proper types
    page = parseInt(page);
    limit = parseInt(limit);

    const filter = {};

    // ✅ If "My Project" selected, filter by logged-in user
    if (type === "true" && req.user?._id) {
      filter.user = req.user._id;
    }

    // ✅ Filter by project status if provided
    if (status) {
      filter.status = status;
    }

    console.log("Filter Used:", filter);

    // ✅ Fetch paginated projects
    const projects = await Project.find(filter)
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ createdAt: -1 });

    // ✅ Count total projects
    const total = await Project.countDocuments(filter);

    // ✅ Send response
    res.json({
      success: true,
      projects,
      total,
      page,
      pages: Math.ceil(total / limit),
    });
  } catch (err) {
    console.error("Error in getProjects:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};


// ✅ Get Project by ID with optional Task filter
module.exports.getProjectById = async (req, res) => {
  try {
    const projectId = req.params.id;
    const { status } = req.query; // Optional task filter

    if (!projectId) {
      return res.status(400).json({ message: "Project ID is required" });
    }

    // Fetch project
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    // Build task filter
    const taskFilter = { project: projectId };
    if (status) {
      taskFilter.status = status;
    }

    // Fetch tasks with optional filter
    const tasks = await Task.find(taskFilter).sort({ createdAt: -1 });

    res.json({
      project,
      tasks,
    });
  } catch (err) {
    console.error("Error fetching project by ID:", err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports.updateProject = async (req, res) => {
  try {
    const project = await Project.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true }
    );
    if (!project) return res.status(404).json({ message: "Project not found" });
    res.json(project);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports.deleteProject = async (req, res) => {
  try {
    const project = await Project.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!project) return res.status(404).json({ message: "Project not found" });
    res.json({ message: "Project deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
