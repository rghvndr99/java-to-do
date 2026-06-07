package com.example.todo.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "tasks") // Tells MongoDB to save this as a collection named 'tasks'
public class Task {
    
    @Id // Tells MongoDB to treat this variable as the unique primary key (_id)
    private String id;
    private String title;
    private boolean completed;

    // Default Constructor (Required by Spring/MongoDB)
    public Task() {
    }

    // Parameterized Constructor to easily create objects
    public Task(String title, boolean completed) {
        this.title = title;
        this.completed = completed;
    }

    // Getters and Setters (VS Code can generate these, or you can paste them below)
    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public boolean isCompleted() {
        return completed;
    }

    public void setCompleted(boolean completed) {
        this.completed = completed;
    }
}
