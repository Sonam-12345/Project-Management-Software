const Task = require("../models/Task");

module.exports.createTask = async (req, res) => {
  const { title, description, status, dueDate, project } = req.body;
  try {
    const task = await Task.create({
      title,
      description,
      status,
      dueDate,
      project,
    });
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Fetch all tasks for a project
module.exports.getProjectTasks = async (req, res) => {
  try {
    const { status } = req.query;
    const { projectId } = req.params;

    console.log(projectId,status);
    

    if (!projectId) {
      return res.status(400).json({ message: "Project ID is required" });
    }

    // 🔹 Match field name with your Task model
    const filter = { project:projectId }; // use 'projectId' if that's your schema field

    if (status) { 
      filter.status = status;
    }

    console.log(filter);
    

    // 🔹 Fetch tasks with optional populate (if you need project info)
    const tasks = await Task.find(filter)
      .sort({ dueDate: 1 })
      .populate("_id", "title description") // optional
      .lean();

      console.log(tasks);
      

    return res.status(200).json(tasks);
  } catch (err) {
    console.error("Error fetching project tasks:", err);
    return res.status(500).json({ message: "Server error while fetching tasks" });
  }
};


// Optional: getTasks can use query params like ?project=...&status=...
module.exports.getTasks = async (req, res) => {
  const { project, status } = req.query;
  console.log(project, status);
  
  const filter = {};
  if (project) filter.project = project;
  if (status) filter.status = status;

  try {
    const tasks = await Task.find(filter);
    console.log(tasks);
    
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
