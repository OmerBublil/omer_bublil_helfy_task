const API_URL = 'http://localhost:4000/api';

async function request(url, options = {}) {
  const response = await fetch(API_URL + url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  // DELETE returns 204 without a body
  if (response.status === 204) {
    return null;
  }

  const data = await response.json();

  if (!response.ok) {
    // validation errors come with a list of details
    throw new Error(data.details ? data.details.join(', ') : data.error);
  }

  return data;
}

export function getTasks() {
  return request('/tasks');
}

export function createTask(task) {
  return request('/tasks', { method: 'POST', body: JSON.stringify(task) });
}

export function updateTask(id, task) {
  return request(`/tasks/${id}`, { method: 'PUT', body: JSON.stringify(task) });
}

export function deleteTask(id) {
  return request(`/tasks/${id}`, { method: 'DELETE' });
}

export function toggleTask(id) {
  return request(`/tasks/${id}/toggle`, { method: 'PATCH' });
}

export function reorderTasks(ids) {
  return request('/tasks/reorder', { method: 'PUT', body: JSON.stringify({ ids }) });
}
