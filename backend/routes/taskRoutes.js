const express = require("express");
const {
  createTask,
  getTasks,
  getProjectTasks,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");
const auth = require("../middleware/authMiddleware");
const router = express.Router();

router.use(auth);

router.post("/", createTask);
router.get("/project/:projectId", getProjectTasks);
router.get("/", getTasks);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

module.exports = router;
