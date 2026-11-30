const PRIORITIES = ['low', 'medium', 'high'];

// used for both POST and PUT
function validateTask(req, res, next) {
  const { title, description, priority, completed, dueDate } = req.body;
  const errors = [];

  if (!title || typeof title !== 'string' || title.trim() === '') {
    errors.push('Title is required');
  } else if (title.length > 100) {
    errors.push('Title can be up to 100 characters');
  }

  if (description !== undefined && typeof description !== 'string') {
    errors.push('Description must be a string');
  } else if (description && description.length > 500) {
    errors.push('Description can be up to 500 characters');
  }

  if (priority !== undefined && !PRIORITIES.includes(priority)) {
    errors.push('Priority must be low, medium or high');
  }

  if (completed !== undefined && typeof completed !== 'boolean') {
    errors.push('Completed must be true or false');
  }

  // dueDate is optional, null removes it
  if (dueDate !== undefined && dueDate !== null) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dueDate) || isNaN(Date.parse(dueDate))) {
      errors.push('Due date must be a date in YYYY-MM-DD format');
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({ error: 'Validation failed', details: errors });
  }

  next();
}

function validateId(req, res, next) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid task id' });
  }
  next();
}

module.exports = { validateTask, validateId };
