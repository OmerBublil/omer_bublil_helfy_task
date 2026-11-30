# Task Manager

A task manager app with a React frontend and an Express backend. Tasks are shown in an endless carousel and stored in memory on the server.

## Running the project

Requires Node 20.19+.

Backend (port 4000):

```
cd backend
npm install
npm start
```

Frontend (port 3000), in a second terminal:

```
cd frontend
npm install
npm start
```

The frontend is built with Vite.

## API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| PATCH | `/api/tasks/:id/toggle` | Toggle completed |
| PUT | `/api/tasks/reorder` | Save the order after drag and drop |

Task model:

```js
{
  id: number,
  title: string,           // required, up to 100 chars
  description: string,     // up to 500 chars
  completed: boolean,
  createdAt: Date,
  priority: 'low' | 'medium' | 'high',
  dueDate: string | null   // "YYYY-MM-DD"
}
```

The reorder endpoint expects all the task ids in the new order: `{ "ids": [3, 1, 2] }`.

Errors are returned as `{ "error": "..." }` with status 400 (validation / bad id / invalid JSON), 404 (not found) or 500.

## Project structure

```
backend/
  server.js
  routes/tasks.js           - the endpoints
  middleware/               - validation and error handling
  data/taskStore.js         - in-memory tasks array
frontend/src/
  main-app-layout/App.jsx   - main component, state and API calls
  components/               - TaskList, TaskItem, TaskForm, TaskFilter, Modal, ConfirmDialog
  services/taskService.js   - fetch calls to the backend
  styles/                   - one CSS file per component
```

## Features

- Add, edit, delete (with confirmation) and mark tasks as completed
- Filter by all / pending / completed
- Priority shown by color
- Loading and error states
- Responsive layout
- Search and sorting (custom order, date, priority, due date, title)
- Due dates, highlighted when due today or overdue
- Drag and drop to reorder (in "Custom order" mode, mouse only)
- Dark / light theme
- Filter, sort and theme are saved in localStorage

## Carousel

The carousel is in `TaskList.jsx`, without any library. It keeps the index of the first visible card and shows the next tasks from there (3 on desktop, 2 on tablet, 1 on mobile). There is one extra card rendered on each side. To move, the track slides by one card with a CSS transition, and when the transition ends the index moves by one and the track goes back to its place without animation, so the movement looks continuous. The index wraps around with `%`, so it loops endlessly.

It moves automatically every 4 seconds and stops on hover. There are also arrows and a pause button. If all the tasks fit on the screen, they are shown without sliding.

## Design decisions

- The frontend uses Vite instead of Create React App, which is no longer maintained. `npm start` still runs it on port 3000.
- Tasks are stored in memory, so the data resets when the server restarts.
- Search and sorting are done on the client, since all the tasks are already loaded.
- If all the tasks fit on the screen, the carousel doesn't slide, so the same task isn't shown twice.
- Drag and drop works only in "Custom order" mode. With another sort, the order on the screen isn't the saved order.
- Added a `/reorder` endpoint so the order after drag and drop is saved on the server.

## Time spent

- Backend - about 45 minutes
- Frontend and carousel - about 1 hour
- README - about 30 minutes
- Bonus features - about 1 hour

## Screenshots

Light mode:

![Light mode](screenshots/desktop-light.jpg)

Dark mode:

![Dark mode](screenshots/desktop-dark.jpg)

Mobile:

<img src="screenshots/mobile.jpg" alt="Mobile" width="300" />
