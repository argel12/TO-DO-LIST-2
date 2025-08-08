import React, { useState } from "react";
import AddTodoForm from "./addtodoform";
import TodoItem from "./todoitem";
import "./App.css";

const priorities = { High: 1, Medium: 2, Low: 3 };

function App() {
  const [todos, setTodos] = useState([]);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterCategory, setFilterCategory] = useState("All");
  const [categories, setCategories] = useState(["Work", "Personal", "Shopping"]);

  const addTodo = (todo) => {
    setTodos((prev) => [...prev, todo]);
    if (!categories.includes(todo.category)) {
      setCategories((prev) => [...prev, todo.category]);
    }
  };

  const updateTodo = (id, updatedFields) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, ...updatedFields } : todo))
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const filteredTodos = todos
    .filter((todo) => {
      const matchSearch = todo.text.toLowerCase().includes(search.toLowerCase());
      const matchStatus =
        filterStatus === "All"
          ? true
          : filterStatus === "Completed"
          ? todo.completed
          : filterStatus === "Active"
          ? !todo.completed
          : filterStatus === "Overdue"
          ? new Date(todo.dueDate) < new Date() && !todo.completed
          : true;
      const matchCategory = filterCategory === "All" ? true : todo.category === filterCategory;
      return matchSearch && matchStatus && matchCategory;
    })
    .sort((a, b) => {
      if (priorities[a.priority] !== priorities[b.priority]) {
        return priorities[a.priority] - priorities[b.priority];
      }
      return new Date(a.dueDate) - new Date(b.dueDate);
    });

  return (
    <div className="app">
      <h1>📋 TO DO LIST </h1>
      <AddTodoForm addTodo={addTodo} categories={categories} />
      <div className="filters">
        <input
          type="text"
          placeholder="🔍 Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
          <option>All</option>
          <option>Active</option>
          <option>Completed</option>
          <option>Overdue</option>
        </select>
        <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
          <option>All</option>
          {categories.map((cat, i) => (
            <option key={i}>{cat}</option>
          ))}
        </select>
      </div>
      <div className="todo-list">
        {filteredTodos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            updateTodo={updateTodo}
            deleteTodo={deleteTodo}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
