import Task from "../model/taskModel.js";

export const showTask = async (req, res) => {
  res.send("hello");
};

export const addTask = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({
        success: false,
        message: "Task is required",
      });
    }

    const task = await Task.create({
      text,
      user: req.user._id,
    });

    return res.status(201).json({
      success: true,
      message: "Task added successfully",
      task,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const editTask = async (req, res) => {};

export const deleteTask = async (req, res) => {};
