package com.example.todoapp.dto;

public class TodoDTO {

    private Long id;
    private String title;
    private String description;
    private Boolean completed;

    public TodoDTO() {}

    public TodoDTO(Long id, String title, String description, Boolean completed) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.completed = completed;
    }

    // getters & setters
}