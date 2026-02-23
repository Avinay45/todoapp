import React, { useEffect, useState } from "react";
import { getTodos } from "./api/todoService";
import TodoList from "./components/TodoList";
import AddTodo from "./components/AddTodo";
import "./styles/App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("");

  const fetchTodos = async () => {
    const response = await getTodos(filter);
    setTodos(response.data);
  };

  useEffect(() => {
    fetchTodos();
  }, [filter]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Todo App</h1>

      {/* Filter Buttons */}
      <div style={{ marginBottom: "15px" }}>
        <button onClick={() => setFilter("")}>All</button>
        <button onClick={() => setFilter(true)}>Completed</button>
        <button onClick={() => setFilter(false)}>Pending</button>
      </div>

      <AddTodo fetchTodos={fetchTodos} />
      <TodoList todos={todos} fetchTodos={fetchTodos} />
    </div>
  );
}

export default App;
