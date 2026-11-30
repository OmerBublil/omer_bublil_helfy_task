// in-memory store - everything resets when the server restarts

let tasks = [
  {
    id: 1,
    title: 'Set up project structure',
    description: 'Create the backend and frontend folders and install dependencies.',
    completed: true,
    createdAt: new Date('2026-11-28T09:00:00Z'),
    priority: 'high',
  },
  {
    id: 2,
    title: 'Build REST API',
    description: 'Implement CRUD endpoints for tasks with validation and error handling.',
    completed: false,
    createdAt: new Date('2026-11-28T11:30:00Z'),
    priority: 'high',
  },
  {
    id: 3,
    title: 'Design the carousel',
    description: 'Endless animated carousel for displaying tasks.',
    completed: false,
    createdAt: new Date('2026-11-29T08:15:00Z'),
    priority: 'medium',
  },
  {
    id: 4,
    title: 'Write README',
    description: 'Document setup steps, API endpoints and design decisions.',
    completed: false,
    createdAt: new Date('2026-11-29T14:45:00Z'),
    priority: 'low',
  },
];

let nextId = tasks.length + 1;

function getAll() {
  return tasks;
}

function getById(id) {
  return tasks.find((task) => task.id === id);
}

function create(data) {
  const task = {
    id: nextId++,
    title: data.title.trim(),
    description: data.description ? data.description.trim() : '',
    completed: false,
    createdAt: new Date(),
    priority: data.priority || 'medium',
  };
  tasks.push(task);
  return task;
}

// only the fields that were sent are changed
function update(id, data) {
  const task = getById(id);
  if (!task) return null;

  task.title = data.title.trim();
  if (data.description !== undefined) task.description = data.description.trim();
  if (data.priority !== undefined) task.priority = data.priority;
  if (data.completed !== undefined) task.completed = data.completed;

  return task;
}

function remove(id) {
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) return false;
  tasks.splice(index, 1);
  return true;
}

function toggle(id) {
  const task = getById(id);
  if (!task) return null;
  task.completed = !task.completed;
  return task;
}

module.exports = { getAll, create, update, remove, toggle };
