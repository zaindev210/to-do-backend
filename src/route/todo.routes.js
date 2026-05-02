import express from "express";
import dbConnection from "../config/dbConfig.js";
import {
  addTask,
  addTasks,
  updateTask,
  getAll,
  tasksData,
  updateTasks,
  deleteTasks,
  getSingle,
} from "../controllers/todo.controller.js";

dbConnection();
const router = express.Router();
router.use(express.urlencoded({ extended: true }));
router.use(express.json());
router.get("/tasks-api", tasksData);

router.get("/tasks", getAll);
router.get("/tasks/:id", getSingle);
router.post("/add", addTasks);
router.get("/addTask", addTask);
router.delete("/delete/:id", deleteTasks);
router.get("/update/:id", updateTask);
router.post("/update/:id", updateTasks);

export default router;
