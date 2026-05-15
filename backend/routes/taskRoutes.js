const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  getTasks, getTaskById, createTask, updateTask,
  deleteTask, deleteCompletedTasks, toggleTask, getStats,
} = require('../controllers/taskController');

router.use(protect); // ALL task routes require login — applied to every route below

router.get('/stats', getStats);                  // GET  /api/tasks/stats
router.delete('/completed', deleteCompletedTasks); // DELETE /api/tasks/completed

router.route('/')
  .get(getTasks)    // GET  /api/tasks
  .post(createTask); // POST /api/tasks

router.route('/:id')
  .get(getTaskById)  // GET    /api/tasks/123
  .put(updateTask)   // PUT    /api/tasks/123
  .delete(deleteTask); // DELETE /api/tasks/123

router.patch('/:id/toggle', toggleTask); // PATCH /api/tasks/123/toggle

module.exports = router;