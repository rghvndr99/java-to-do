# Todo Backend

This is the Spring Boot API for the todo app. It keeps tasks in MongoDB and exposes a small REST API that the React frontend uses.

The backend runs on port `8081` by default, so the base API URL is:

```text
http://localhost:8081/api/tasks
```

## What It Uses

- Java 21
- Spring Boot
- Spring Web MVC
- Spring Data MongoDB
- Maven wrapper, so you do not need Maven installed separately
- MongoDB running locally

## Before You Start

Make sure MongoDB is running on your machine. The app is configured to use:

```properties
mongodb://localhost:27017/todoDB
```

You can change this in:

```text
src/main/resources/application.properties
```

## Run The Backend

From this `todo` folder:

```bash
./mvnw spring-boot:run
```

On Windows PowerShell:

```powershell
.\mvnw.cmd spring-boot:run
```

If everything starts correctly, the API should be available at:

```text
http://localhost:8081/api/tasks
```

## Run With Docker

From the root of the repository:

```bash
docker compose up --build
```

Compose starts MongoDB, this backend, and the React frontend together. The backend still listens on:

```text
http://localhost:8081/api/tasks
```

## API Endpoints

### Get all tasks

```http
GET /api/tasks
```

### Create a task

```http
POST /api/tasks
Content-Type: application/json
```

```json
{
  "title": "Buy milk",
  "completed": false
}
```

### Update a task

```http
PUT /api/tasks/{id}
Content-Type: application/json
```

```json
{
  "title": "Buy milk and bread",
  "completed": false
}
```

The update endpoint expects both `title` and `completed`, so the frontend sends the current completed value even when only the title is being edited.

### Delete a task

```http
DELETE /api/tasks/{id}
```

## Run Tests

```bash
./mvnw test
```

On Windows PowerShell:

```powershell
.\mvnw.cmd test
```

## Notes

The frontend is allowed through CORS from `http://localhost:5173`, which is Vite's default dev URL. If the frontend runs on a different port, update the `@CrossOrigin` value in `TaskController`.
