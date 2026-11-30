import '../styles/TaskItem.css';

function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function TaskItem({ task, onToggle, onEdit, onDelete }) {
  return (
    <div className={`task-item task-item--${task.priority} ${task.completed ? 'task-item--completed' : ''}`}>
      <div className="task-item-top">
        <button
          className={task.completed ? 'task-check task-check--done' : 'task-check'}
          onClick={() => onToggle(task.id)}
          title={task.completed ? 'Mark as not done' : 'Mark as done'}
        >
          ✓
        </button>
        <span className="priority-badge">{task.priority}</span>
      </div>

      <h3 className="task-item-title">{task.title}</h3>
      <p className="task-item-description">{task.description || 'No description'}</p>

      <div className="task-item-footer">
        <span className="task-item-date">Created {formatDate(task.createdAt)}</span>
        <div className="task-item-actions">
          <button className="link-btn" onClick={() => onEdit(task)}>
            Edit
          </button>
          <button className="link-btn link-btn--danger" onClick={() => onDelete(task)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskItem;
