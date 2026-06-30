const express = require('express');
const { createTask, getAllTasks, applyToTask, getContributions, updateTask, deleteTask } = require('../controllers/taskController');

const router = express.Router();

router.post('/tasks', createTask);
router.get('/tasks', getAllTasks);
router.put('/tasks/:id', updateTask);
router.delete('/tasks/:id', deleteTask);
router.post('/apply/:id', applyToTask);
router.get('/contributions', getContributions);

module.exports = router;