package com.example.todo.controller;

import com.example.todo.model.Task;
import com.example.todo.repository.TaskRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController // Tells Spring this class handles REST API endpoints
@CrossOrigin(origins = {"http://localhost:5173", "http://127.0.0.1:5173"})
@RequestMapping("/api/tasks") // Base URL route for all methods in this file
public class TaskController {
    private final TaskRepository repository;

        // Spring will automatically inject our repository here
    public TaskController(TaskRepository repository) {
        this.repository = repository;
    }

        // 1. CREATE: Add a new task (POST http://localhost:8080/api/tasks)
    @PostMapping
    public Task createTask(@RequestBody Task task) {
        return repository.save(task);
    }

        // 2. READ: Get all tasks (GET http://localhost:8080/api/tasks)
    @GetMapping
    public List<Task> getAllTasks() {
        return repository.findAll();
    }

        // 3. DELETE: Remove a task by ID (DELETE http://localhost:8080/api/tasks/your-id-here)
    @DeleteMapping("/{id}")
    public void deleteTask(@PathVariable String id) {
        repository.deleteById(id);
    }

    // 4. UPDATE: Update a task's details by ID (PUT http://localhost:8080/api/tasks/your-id-here)
    @PutMapping("/{id}")
    public Task updateTask(@PathVariable String id, @RequestBody Task updatedTaskDetails) {
        // Step A: Find the existing task by ID. If not found, throw an error.
        return repository.findById(id)
            .map(existingTask -> {
                // Step B: Update the fields with new incoming data
                existingTask.setTitle(updatedTaskDetails.getTitle());
                existingTask.setCompleted(updatedTaskDetails.isCompleted());
                
                // Step C: Save the updated task back to MongoDB
                return repository.save(existingTask);
            })
            .orElseThrow(() -> new RuntimeException("Task not found with id: " + id));
    }
    
}
