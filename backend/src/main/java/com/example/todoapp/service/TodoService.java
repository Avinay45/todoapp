package com.example.todoapp.service;

import java.util.List;

import com.example.todoapp.model.Todo;

public interface TodoService {

    List<Todo> getAllTodos(Boolean completed);

    Todo createTodo(Todo todo);

    Todo updateTodo(Long id, Todo todo);

    void deleteTodo(Long id);
}