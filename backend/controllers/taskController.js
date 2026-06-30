const Task = require('../models/Task');


// CREATE TASK
const createTask = async (req, res) => {
  try {
    const { title, description, postedBy } = req.body;

    if (!title || !description || !postedBy) {
      return res.status(400).json({
        error: 'Title, description, and postedBy are required'
      });
    }

    // Auto increment custom numeric ID
    const lastTask = await Task.findOne().sort({ id: -1 });
    const nextId = lastTask ? lastTask.id + 1 : 1;

    const task = new Task({
      id: nextId,
      title,
      description,
      postedBy,
      status: 'Open'
    });

    const savedTask = await task.save();
    res.status(200).json(savedTask);

  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({ error: 'Failed to create task' });
  }
};


// GET ALL TASKS
const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find();
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
};


// APPLY TO TASK
const applyToTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { username } = req.query;

    if (!username) {
      return res.status(400).json({ error: 'Username is required' });
    }

    const task = await Task.findOne({ id: parseInt(id) });

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    task.assignedTo = username;
    task.status = 'Applied';

    const updatedTask = await task.save();
    res.status(200).json(updatedTask);

  } catch (error) {
    res.status(500).json({ error: 'Failed to apply to task' });
  }
};


// GET CONTRIBUTIONS
const getContributions = async (req, res) => {
  try {
    const { username } = req.query;

    if (!username) {
      return res.status(400).json({ error: 'Username is required' });
    }

    const tasks = await Task.find({ assignedTo: username });
    res.status(200).json(tasks);

  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch contributions' });
  }
};


// UPDATE TASK
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, postedBy } = req.body;

    const task = await Task.findOne({ id: parseInt(id) });

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    if (title) task.title = title;
    if (description) task.description = description;
    if (postedBy) task.postedBy = postedBy;

    const updatedTask = await task.save();
    res.status(200).json(updatedTask);

  } catch (error) {
    res.status(500).json({ error: 'Failed to update task' });
  }
};


// DELETE TASK  
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedTask = await Task.findOneAndDelete({
      id: parseInt(id)
    });

    if (!deletedTask) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.status(200).json({
      message: 'Task deleted successfully',
      task: deletedTask
    });

  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({ error: 'Failed to delete task' });
  }
};


module.exports = {
  createTask,
  getAllTasks,
  applyToTask,
  getContributions,
  updateTask,
  deleteTask
};