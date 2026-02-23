import React from "react";
import TodoItem from "./TodoItem";

function TodoList({ todos, fetchTodos }) {
  return (
    <div>
      <h2>Todo List</h2>

      {todos.length === 0 ? (
        <p>No todos yet 👀</p>
      ) : (
        todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} fetchTodos={fetchTodos} />
        ))
      )}
    </div>
  );
}

export default TodoList;
