# Todo Frontend

This is the React frontend for the Java + Mongo todo app. It talks to the Spring Boot API, shows the task list, and lets you add, edit, and delete tasks.

The app is intentionally simple: most of the logic is in `src/App.jsx`, which makes it easy to follow while learning or debugging.

## What It Uses

- React
- Vite
- Plain CSS
- Fetch API for backend calls
- ESLint for basic checks

## Backend Assumption

The frontend expects the backend to be running here:

```text
http://localhost:8081/api/tasks
```

Start the backend first from the `todo` folder, then run this frontend.

## Install Dependencies

From this `todo-frontend` folder:

```bash
npm install
```

## Run The App

```bash
npm run dev
```

Vite will usually open the app at:

```text
http://localhost:5173
```

If that port is already busy, Vite may choose another port. In that case, the backend CORS setting may also need to be updated.

## Run With Docker

From the root of the repository:

```bash
docker compose up --build
```

The frontend is served at:

```text
http://localhost:5173
```

The Docker setup also starts MongoDB and the Spring Boot backend, so this is the easiest way to run the whole project.

## Available Scripts

### Start development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

### Run lint

```bash
npm run lint
```

## Features

- Load tasks from the backend
- Add a new task
- Edit an existing task title inline
- Delete a task
- Refresh the list after changes so the UI stays in sync with MongoDB

## Small Implementation Notes

The edit flow uses the backend's `PUT /api/tasks/{id}` endpoint. That API expects a full task update, so the frontend sends both the edited `title` and the existing `completed` value.

The API URL is currently defined near the top of `src/App.jsx`:

```js
const API_URL = 'http://localhost:8081/api/tasks';
```

If the backend port changes, update that value.
