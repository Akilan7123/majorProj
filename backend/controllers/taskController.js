const Task = require('../models/Task');

// GET ALL TASKS: GET /api/tasks
const getTasks = async (req, res) => {
  try {
    const { status, search, sort } = req.query; // get filter options from URL
    let query = { user: req.user._id }; // IMPORTANT: only get THIS user's tasks

    // Filter by status
    if (status === 'completed') query.completed = true;
    else if (status === 'pending') query.completed = false;

    // Search in title or description
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },      // 'i' = case insensitive
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    // Sort options
    let sortOption = { createdAt: -1 }; // default: newest first
    if (sort === 'oldest') sortOption = { createdAt: 1 };
    else if (sort === 'priority') sortOption = { priority: -1 };
    else if (sort === 'dueDate') sortOption = { dueDate: 1 };

    const tasks = await Task.find(query).sort(sortOption);
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ONE TASK: GET /api/tasks/:id
const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id); // :id from the URL
    if (!task) return res.status(404).json({ message: 'Task not found' });

    // Make sure this task belongs to the logged-in user
    if (task.user.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Not authorized' });

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE TASK: POST /api/tasks
const createTask = async (req, res) => {
  try {
    const { title, description, priority, dueDate } = req.body;
    const task = await Task.create({
      user: req.user._id, // attach to current user
      title,
      description,
      priority,
      dueDate,
    });
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE TASK: PUT /api/tasks/:id
const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    if (task.user.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Not authorized' });

    const updated = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    // { new: true } means return the UPDATED document, not the old one
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE TASK: DELETE /api/tasks/:id
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    if (task.user.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Not authorized' });

    await task.deleteOne();
    res.json({ message: 'Task removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE ALL COMPLETED: DELETE /api/tasks/completed
const deleteCompletedTasks = async (req, res) => {
  try {
    await Task.deleteMany({ user: req.user._id, completed: true });
    res.json({ message: 'All completed tasks deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// TOGGLE COMPLETE: PATCH /api/tasks/:id/toggle
const toggleTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    if (task.user.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Not authorized' });

    task.completed = !task.completed; // flip true→false or false→true
    await task.save();
    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// STATS: GET /api/tasks/stats
const getStats = async (req, res) => {
  try {
    const userId = req.user._id;
    const now = new Date();

    const total     = await Task.countDocuments({ user: userId });
    const completed = await Task.countDocuments({ user: userId, completed: true });
    const pending   = await Task.countDocuments({ user: userId, completed: false });
    const overdue   = await Task.countDocuments({
      user: userId,
      completed: false,
      dueDate: { $lt: now }, // due date is in the past
    });

    res.json({ total, completed, pending, overdue });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getTasks, getTaskById, createTask, updateTask,
  deleteTask, deleteCompletedTasks, toggleTask, getStats,
};