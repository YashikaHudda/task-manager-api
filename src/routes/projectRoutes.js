const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const authenticateToken = require('../middleware/auth');
const { validateTask } = require('../middleware/validate');

// Note: No "/projects" prefix needed here because it's handled in app.js
router.post('/', authenticateToken, taskController.createProject);
router.get('/', authenticateToken, taskController.getProjects);

// These routes will now map to /api/projects/:projectId/tasks
router.post('/:projectId/tasks', authenticateToken, validateTask, taskController.createTask);
router.get('/:projectId/tasks', authenticateToken, taskController.getTasksByProject);

module.exports = router;