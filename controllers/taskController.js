const mongoose = require('mongoose');
const Task = require('../models/Task');

// Helper to validate MongoDB ObjectId format
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// @desc    Create a new task
// @route   POST /api/tasks
exports.createTask = async (req, res, next) => {
  try {
    const { title, description, isCompleted, dueDate } = req.body;

    if (!title || typeof title !== 'string' || title.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation Error: Task title is required.',
      });
    }

    const task = await Task.create({
      title,
      description,
      isCompleted,
      dueDate,
    });

    return res.status(201).json({
      success: true,
      data: task,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: Object.values(error.errors).map((val) => val.message).join(', '),
      });
    }
    next(error);
  }
};

// @desc    Get all tasks (with optional ?completed=true/false filter)
// @route   GET /api/tasks
exports.getAllTasks = async (req, res, next) => {
  try {
    const filter = {};

    if (req.query.completed !== undefined) {
      if (req.query.completed === 'true') filter.isCompleted = true;
      else if (req.query.completed === 'false') filter.isCompleted = false;
      else {
        return res.status(400).json({
          success: false,
          message: 'Query parameter "completed" must be true or false.',
        });
      }
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get a single task by ID
// @route   GET /api/tasks/:id
exports.getTaskById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(404).json({
        success: false,
        message: `Task not found with ID: ${id}`,
      });
    }

    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: `Task not found with ID: ${id}`,
      });
    }

    return res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update an existing task
// @route   PUT /api/tasks/:id  &  PATCH /api/tasks/:id
exports.updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(404).json({
        success: false,
        message: `Task not found with ID: ${id}`,
      });
    }

    // Prevent empty title updates
    if (req.body.title !== undefined && req.body.title.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation Error: Title cannot be empty.',
      });
    }

    const updatedTask = await Task.findByIdAndUpdate(id, req.body, {
      new: true,           // Return the modified document
      runValidators: true, // Enforce schema validation on update
    });

    if (!updatedTask) {
      return res.status(404).json({
        success: false,
        message: `Task not found with ID: ${id}`,
      });
    }

    return res.status(200).json({
      success: true,
      data: updatedTask,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: Object.values(error.errors).map((val) => val.message).join(', '),
      });
    }
    next(error);
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
exports.deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(404).json({
        success: false,
        message: `Task not found with ID: ${id}`,
      });
    }

    const deletedTask = await Task.findByIdAndDelete(id);

    if (!deletedTask) {
      return res.status(404).json({
        success: false,
        message: `Task not found with ID: ${id}`,
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Task deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};