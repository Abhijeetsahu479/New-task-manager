import express from "express";

import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} from "../Controllers/TaskController.js";

import AuthMiddleware from "../Middleware/AuthMiddleware.js";

const Router = express.Router();

// Create Task
Router.post("/", AuthMiddleware, createTask);

// Get All Tasks
Router.get("/", AuthMiddleware, getTasks);

// Update Task
Router.put("/:id", AuthMiddleware, updateTask);

// Delete Task
Router.delete("/:id", AuthMiddleware, deleteTask);

export default Router; 