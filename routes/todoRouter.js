import express from "express";
import {
  addTask,
  deleteTask,
  editTask,
  showTask,
  updateStatus,
} from "../controller/todoController.js";
import { protect } from "../middleware/protect.js";

const todoRouter = express.Router();

todoRouter.get("/showTask", protect, showTask);
todoRouter.post("/addTask", protect, addTask);
todoRouter.put("/editTask/:id", protect, editTask);
todoRouter.put("/updateStatus/:id", updateStatus);
todoRouter.delete("/deleteTask/:id", protect, deleteTask);

export default todoRouter;
