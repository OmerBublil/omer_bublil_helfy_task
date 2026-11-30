import { useState, useEffect } from 'react';
import TaskItem from './TaskItem';
import '../styles/TaskList.css';

// how many cards fit on the screen
function getVisibleCount() {
  if (window.innerWidth < 640) return 1;
  if (window.innerWidth < 1024) return 2;
  return 3;
}

function TaskList({ tasks, onToggle, onEdit, onDelete, onReorder, canDrag, emptyMessage }) {
  const [startIndex, setStartIndex] = useState(0);
  const [moving, setMoving] = useState(0); // 1 = sliding to next, -1 = sliding to previous, 0 = not moving
  const [visibleCount, setVisibleCount] = useState(getVisibleCount());
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [draggedId, setDraggedId] = useState(null);

  // only slide when there are more tasks than fit on the screen
  const canSlide = tasks.length > visibleCount;

  useEffect(() => {
    const handleResize = () => setVisibleCount(getVisibleCount());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const goNext = () => {
    if (moving === 0) setMoving(1);
  };

  const goPrev = () => {
    if (moving === 0) setMoving(-1);
  };

  // autoplay, stops when the mouse is on the carousel or while dragging
  useEffect(() => {
    if (!canSlide || !isPlaying || isHovered || draggedId) return;
    const timer = setInterval(goNext, 4000);
    return () => clearInterval(timer);
  }, [canSlide, isPlaying, isHovered, draggedId, moving]);

  // when the slide animation ends, move the index by one and put the track back in place
  // (without animation), so it looks like the cards kept going
  const handleTransitionEnd = (e) => {
    if (e.target !== e.currentTarget) return; // ignore the transitions of the cards inside
    setStartIndex((index) => (index + moving + tasks.length) % tasks.length);
    setMoving(0);
  };

  const handleDrop = (targetId) => {
    if (draggedId && draggedId !== targetId) {
      onReorder(draggedId, targetId);
    }
    setDraggedId(null);
  };

  if (tasks.length === 0) {
    return <div className="carousel-empty">{emptyMessage}</div>;
  }

  const cardWidth = 100 / visibleCount;

  // the visible cards + one extra on each side, so there's a card to slide in.
  // % makes it go back to the first task after the last one
  let shownTasks = tasks;
  let trackStyle = {};
  if (canSlide) {
    shownTasks = [];
    for (let i = -1; i <= visibleCount; i++) {
      shownTasks.push(tasks[(startIndex + i + tasks.length) % tasks.length]);
    }
    trackStyle = {
      transform: `translateX(-${(1 + moving) * cardWidth}%)`,
      transition: moving !== 0 ? 'transform 0.5s ease' : 'none',
    };
  }

  return (
    <div
      className="carousel"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="carousel-body">
        {canSlide && (
          <button className="carousel-arrow" onClick={goPrev} aria-label="Previous">
            ‹
          </button>
        )}

        <div className="carousel-viewport">
          <div
            className={canSlide ? 'carousel-track' : 'carousel-track carousel-track--static'}
            style={trackStyle}
            onTransitionEnd={handleTransitionEnd}
          >
            {shownTasks.map((task, i) => (
              <div
                // task id + position, so react doesn't reuse a card for a different task
                // (otherwise colors like the green check animate from the old task)
                key={`${task.id}-${i}`}
                className={draggedId === task.id ? 'carousel-slide dragging' : 'carousel-slide'}
                style={{ width: `${cardWidth}%` }}
                draggable={canDrag}
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', task.id); // firefox needs this
                  setDraggedId(task.id);
                }}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => handleDrop(task.id)}
                onDragEnd={() => setDraggedId(null)}
              >
                <TaskItem task={task} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
              </div>
            ))}
          </div>
        </div>

        {canSlide && (
          <button className="carousel-arrow" onClick={goNext} aria-label="Next">
            ›
          </button>
        )}
      </div>

      {canSlide && (
        <div className="carousel-footer">
          <span className="carousel-counter">
            {(startIndex % tasks.length) + 1} / {tasks.length}
          </span>
          <button className="btn btn-ghost btn-small" onClick={() => setIsPlaying(!isPlaying)}>
            {isPlaying ? 'Pause' : 'Play'}
          </button>
        </div>
      )}

      {tasks.length > 1 && (
        <p className="carousel-hint">
          {canDrag
            ? 'Drag a card onto another one to change the order'
            : 'Choose "Custom order" to change the order by dragging'}
        </p>
      )}
    </div>
  );
}

export default TaskList;
