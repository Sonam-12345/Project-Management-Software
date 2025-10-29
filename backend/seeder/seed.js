const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();
const User = require("../models/user");
const Project = require("../models/project");
const Task = require("../models/task");

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  await User.deleteMany({});
  await Project.deleteMany({});
  await Task.deleteMany({});

  const hashed = await bcrypt.hash("Test@123", 10);
  const user = await User.create({
    email: "test@example.com",
    password: hashed,
  });

  const projects = await Project.insertMany([
    {
      title: "Project 1",
      description: "Desc 1",
      status: "active",
      user: user._id,
    },
    {
      title: "Project 2",
      description: "Desc 2",
      status: "completed",
      user: user._id,
    },
  ]);

  const tasks = [];
  projects.forEach((p) => {
    tasks.push(
      {
        title: "Task 1",
        description: "T1",
        status: "todo",
        dueDate: new Date(),
        project: p._id,
      },
      {
        title: "Task 2",
        description: "T2",
        status: "in-progress",
        dueDate: new Date(),
        project: p._id,
      },
      {
        title: "Task 3",
        description: "T3",
        status: "done",
        dueDate: new Date(),
        project: p._id,
      }
    );
  });

  await Task.insertMany(tasks);
  console.log("Database seeded!");
  mongoose.disconnect();
};

seed();

//node seed/seed.js
