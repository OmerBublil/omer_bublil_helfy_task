const express = require('express');
const taskStore = require('../data/taskStore');
const { validateTask, validateId } = require('../middleware/validateTask');

const router = express.Router();

// get all tasks
router.get('/', (req, res) => {
  res.json(taskStore.getAll());
});

// create a task
router.post('/', validateTask, (req, res) => {
  const task = taskStore.create(req.body);
  res.status(201).json(task);
});

// save the new order after drag and drop
// has to be before /:id, otherwise "reorder" is treated as an id
router.put('/reorder', (req, res) => {
  const { ids } = req.body;
  if (!Array.isArray(ids)) {
    return res.status(400).json({ error: 'ids must be an array' });
  }

  const tasks = taskStore.reorder(ids);
  if (!tasks) {
    return res.status(400).json({ error: 'ids must match the existing tasks' });
  }
  res.json(tasks);
});

// update a task
router.put('/:id', validateId, validateTask, (req, res) => {
  const task = taskStore.update(Number(req.params.id), req.body);
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }
  res.json(task);
});

// delete a task
router.delete('/:id', validateId, (req, res) => {
  const deleted = taskStore.remove(Number(req.params.id));
  if (!deleted) {
    return res.status(404).json({ error: 'Task not found' });
  }
  res.status(204).send();
});

// toggle completed
router.patch('/:id/toggle', validateId, (req, res) => {
  const task = taskStore.toggle(Number(req.params.id));
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }
  res.json(task);
});

module.exports = router;
