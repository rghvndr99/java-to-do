package com.example.todo.repository;

import com.example.todo.model.Task;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TaskRepository extends MongoRepository<Task, String> {
    // MongoRepository<TypeOfData, TypeOfId> 
    // This gives us built-in methods like save(), findAll(), deleteById() automatically!
}
