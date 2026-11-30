// in-memory store - everything resets when the server restarts

// YYYY-MM-DD for today + n days, so the sample due dates always make sense
function daysFromNow(n) {
  const date = new Date();
  date.setDate(date.getDate() + n);
  return date.toISOString().slice(0, 10);
}

let tasks = [
  {
    id: 1,
    title: 'Set up project structure',
    description: 'Create the backend and frontend folders and install dependencies.',
    completed: true,
    createdAt: new Date('2026-11-28T09:00:00Z'),
    priority: 'high',
    dueDate: null,
  },
  {
    id: 2,
    title: 'Build REST API',
    description: 'Implement CRUD endpoints for tasks with validation and error handling.',
    completed: false,
    createdAt: new Date('2026-11-28T11:30:00Z'),
    priority: 'high',
    dueDate: daysFromNow(2),
  },
  {
    id: 3,
    title: 'Design the carousel',
    description: 'Endless animated carousel for displaying tasks.',
    completed: false,
    createdAt: new Date('2026-11-29T08:15:00Z'),
    priority: 'medium',
    dueDate: daysFromNow(-1),
  },
  {
    id: 4,
    title: 'Write README',
    description: 'Document setup steps, API endpoints and design decisions.',
    completed: false,
    createdAt: new Date('2026-11-29T14:45:00Z'),
    priority: 'low',
    dueDate: daysFromNow(10),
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
    dueDate: data.dueDate || null,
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
  if (data.dueDate !== undefined) task.dueDate = data.dueDate;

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

// ids = all the task ids in the new order. returns null if they don't match
function reorder(ids) {
  if (ids.length !== tasks.length || new Set(ids).size !== ids.length) return null;

  const newOrder = [];
  for (const id of ids) {
    const task = getById(id);
    if (!task) return null;
    newOrder.push(task);
  }

  tasks = newOrder;
  return tasks;
}

module.exports = { getAll, create, update, remove, toggle, reorder };
