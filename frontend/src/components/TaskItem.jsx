import '../styles/TaskItem.css';

function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function TaskItem({ task, onToggle, onEdit, onDelete }) {
  // today as YYYY-MM-DD (en-CA gives this format), so it can be compared to dueDate
  const today = new Date().toLocaleDateString('en-CA');

  let dueText = '';
  let dueClass = 'due-chip';
  if (task.dueDate) {
    dueText = 'Due ' + formatDate(task.dueDate);
    if (task.completed) {
      dueClass += ' due-chip--done';
    } else if (task.dueDate < today) {
      dueText = 'Overdue - ' + formatDate(task.dueDate);
      dueClass += ' due-chip--overdue';
    } else if (task.dueDate === today) {
      dueText = 'Due today';
      dueClass += ' due-chip--today';
    }
  }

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

      {task.dueDate && <span className={dueClass}>{dueText}</span>}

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
