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
