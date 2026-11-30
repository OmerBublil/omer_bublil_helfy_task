import { useState, useEffect } from 'react';
import * as taskService from '../services/taskService';
import TaskForm from '../components/TaskForm';
import TaskFilter from '../components/TaskFilter';
import TaskList from '../components/TaskList';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import '../styles/App.css';

const priorityOrder = { high: 1, medium: 2, low: 3 };

function sortTasks(tasks, sortBy) {
  const sorted = [...tasks];

  if (sortBy === 'newest') {
    sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } else if (sortBy === 'oldest') {
    sorted.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  } else if (sortBy === 'priority') {
    sorted.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
  } else if (sortBy === 'title') {
    sorted.sort((a, b) => a.title.localeCompare(b.title));
  }

  return sorted;
}

function App() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [search, setSearch] = useState('');

  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await taskService.getTasks();
      setTasks(data);
    } catch {
      setError('Could not load the tasks. Make sure the server is running on port 4000.');
    }
    setIsLoading(false);
  };

  const showMessage = (text, type = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 3000);
  };

  // no try/catch here - TaskForm catches the error and shows it in the form
  const handleCreate = async (taskData) => {
    const newTask = await taskService.createTask(taskData);
    setTasks([...tasks, newTask]);
    showMessage('Task added');
  };

  const handleUpdate = async (taskData) => {
    const updatedTask = await taskService.updateTask(editingTask.id, taskData);
    setTasks(tasks.map((task) => (task.id === updatedTask.id ? updatedTask : task)));
    setEditingTask(null);
    showMessage('Task updated');
  };

  const handleToggle = async (id) => {
    try {
      const updatedTask = await taskService.toggleTask(id);
      setTasks(tasks.map((task) => (task.id === id ? updatedTask : task)));
    } catch (err) {
      showMessage(err.message, 'error');
    }
  };

  const handleDelete = async () => {
    try {
      await taskService.deleteTask(deletingTask.id);
      setTasks(tasks.filter((task) => task.id !== deletingTask.id));
      setDeletingTask(null);
      showMessage('Task deleted');
    } catch (err) {
      showMessage(err.message, 'error');
    }
  };

  const completedCount = tasks.filter((task) => task.completed).length;
  const counts = {
    all: tasks.length,
    completed: completedCount,
    pending: tasks.length - completedCount,
  };

  let filteredTasks = tasks;
  if (filter === 'completed') {
    filteredTasks = tasks.filter((task) => task.completed);
  } else if (filter === 'pending') {
    filteredTasks = tasks.filter((task) => !task.completed);
  }

  if (search.trim()) {
    const text = search.trim().toLowerCase();
    filteredTasks = filteredTasks.filter(
      (task) =>
        task.title.toLowerCase().includes(text) || task.description.toLowerCase().includes(text)
    );
  }

  filteredTasks = sortTasks(filteredTasks, sortBy);

  const progress = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header-inner">
          <div>
            <p className="app-date">{today}</p>
            <h1>Task Manager</h1>
          </div>
          <div className="header-side">
            <div className="progress">
              <p className="progress-label">
                <strong>{completedCount}</strong> of {tasks.length} done
              </p>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${progress}%` }} />
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="app-main">
        <section className="card">
          <h2 className="section-title">New task</h2>
          <TaskForm onSubmit={handleCreate} submitLabel="Add task" />
        </section>

        <section className="tasks-section">
          <h2 className="section-title">Your tasks</h2>
          <TaskFilter
            filter={filter}
            setFilter={setFilter}
            counts={counts}
            search={search}
            setSearch={setSearch}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />

          {isLoading && (
            <div className="status-box">
              <div className="spinner" />
              <p>Loading tasks...</p>
            </div>
          )}

          {!isLoading && error && (
            <div className="status-box status-box--error">
              <p>{error}</p>
              <button className="btn btn-primary" onClick={loadTasks}>
                Try again
              </button>
            </div>
          )}

          {!isLoading && !error && (
            <TaskList
              key={filter} // start the carousel from the beginning when the filter changes
              tasks={filteredTasks}
              onToggle={handleToggle}
              onEdit={setEditingTask}
              onDelete={setDeletingTask}
              emptyMessage={tasks.length === 0 ? 'No tasks yet, add one above.' : 'No tasks found.'}
            />
          )}
        </section>
      </main>

      {editingTask && (
        <Modal title="Edit task" onClose={() => setEditingTask(null)}>
          <TaskForm
            task={editingTask}
            onSubmit={handleUpdate}
            onCancel={() => setEditingTask(null)}
            submitLabel="Save changes"
          />
        </Modal>
      )}

      {deletingTask && (
        <ConfirmDialog
          taskTitle={deletingTask.title}
          onConfirm={handleDelete}
          onCancel={() => setDeletingTask(null)}
        />
      )}

      {message && <div className={`notification notification--${message.type}`}>{message.text}</div>}
    </div>
  );
}

export default App;
