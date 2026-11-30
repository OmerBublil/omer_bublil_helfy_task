import '../styles/TaskFilter.css';

function TaskFilter({ filter, setFilter, counts, search, setSearch, sortBy, setSortBy }) {
  const filters = ['all', 'pending', 'completed'];

  return (
    <div className="task-filter">
      <div className="filter-tabs">
        {filters.map((name) => (
          <button
            key={name}
            className={filter === name ? 'filter-tab filter-tab--active' : 'filter-tab'}
            onClick={() => setFilter(name)}
          >
            {name.charAt(0).toUpperCase() + name.slice(1)}
            <span className="filter-count">{counts[name]}</span>
          </button>
        ))}
      </div>

      <div className="filter-controls">
        <input
          type="search"
          className="filter-search"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select className="filter-sort" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="manual">Custom order</option>
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="priority">Priority</option>
          <option value="dueDate">Due date</option>
          <option value="title">Title (A-Z)</option>
        </select>
      </div>
    </div>
  );
}

export default TaskFilter;
