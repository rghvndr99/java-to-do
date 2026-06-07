# Java To Do

This repo contains a small full-stack todo app:

- `todo`: Spring Boot backend with MongoDB
- `todo-frontend`: React + Vite frontend
- `docker-compose.yml`: local Docker setup for the whole app

## Run Everything With Docker

Make sure Docker Desktop is installed and running first.

From the root of this repo:

```bash
docker compose up --build
```

Then open:

```text
http://localhost:5173
```

The services exposed on your machine are:

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:8081/api/tasks`

MongoDB is kept inside the Docker network so it does not conflict with any MongoDB already running on your computer.

## Stop The App

```bash
docker compose down
```

To also delete the MongoDB volume and start with an empty database:

```bash
docker compose down -v
```

## How The Containers Talk

Inside Docker, the backend connects to MongoDB with this URI:

```text
mongodb://mongo:27017/todoDB
```

That value is passed through `SPRING_DATA_MONGODB_URI` in `docker-compose.yml`. When you run the backend outside Docker, it falls back to:

```text
mongodb://localhost:27017/todoDB
```

## Run Without Docker

Start MongoDB locally, then run the backend:

```powershell
cd todo
.\mvnw.cmd spring-boot:run
```

In another terminal, run the frontend:

```powershell
cd todo-frontend
npm install
npm run dev
```
