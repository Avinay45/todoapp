import React, { useState } from "react";
import { deleteTodo, updateTodo } from "../api/todoService";

function TodoItem({ todo, fetchTodos }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description);

  const handleDelete = async () => {
    await deleteTodo(todo.id);
    fetchTodos();
  };

  const handleToggleComplete = async () => {
    await updateTodo(todo.id, {
      ...todo,
      completed: !todo.completed,
    });
    fetchTodos();
  };

  const handleUpdate = async () => {
    if (!title.trim()) {
      alert("Title cannot be empty");
      return;
    }

    await updateTodo(todo.id, {
      ...todo,
      title,
      description,
    });

    setIsEditing(false);
    fetchTodos();
  };

  return (
    <div
      style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}
    >
      {isEditing ? (
        <>
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button onClick={handleUpdate}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </>
      ) : (
        <>
          <h3
            style={{ textDecoration: todo.completed ? "line-through" : "none" }}
          >
            {todo.title}
          </h3>
          <p>{todo.description}</p>
        </>
      )}

      <button onClick={handleToggleComplete}>
        {todo.completed ? "Undo" : "Complete"}
      </button>

      <button onClick={() => setIsEditing(!isEditing)}>Edit</button>

      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}

export default TodoItem;
