import express from "express";
import {
  addTask,
  deleteTask,
  editTask,
  showTask,
} from "../controller/todoController.js";
const todoRouter = express.Router();

todoRouter.get("/showTask", showTask);
todoRouter.post("/addTask", addTask);
todoRouter.put("/editTask/:id", editTask);
todoRouter.delete("/deleteTask/:id", deleteTask);

export default todoRouter;
