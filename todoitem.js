import React, { useState } from "react";

function TodoItem({ todo, updateTodo, deleteTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const toggleComplete = () => {
    updateTodo(todo.id, { completed: !todo.completed });
  };

  const handleSave = () => {
    if (!editText.trim()) return alert("TODO cannot be empty.");
    updateTodo(todo.id, { text: editText });
    setIsEditing(false);
  };

  const getDaysDiff = (due) => {
    const now = new Date();
    const dueDate = new Date(due);
    const diff = Math.ceil((dueDate - now) / (1000 * 60 * 60 * 24));
    return diff;
  };

  const isOverdue = new Date(todo.dueDate) < new Date() && !todo.completed;
  const handleDelete = () => deleteTodo(todo.id);

  return (
    <div className={`todo-item ${todo.completed ? "completed" : ""} ${isOverdue ? "overdue" : ""}`}>
      <input type="checkbox" checked={todo.completed} onChange={toggleComplete} />
      {isEditing ? (
        <input value={editText} onChange={(e) => setEditText(e.target.value)} />
      ) : (
        <span onDoubleClick={() => setIsEditing(true)}>{todo.text}</span>
      )}
      <span className={`tag ${todo.priority.toLowerCase()}`}>{todo.priority}</span>
      <span className="category">{todo.category}</span>
      <span className="due">
        Due: {todo.dueDate} (
        {getDaysDiff(todo.dueDate) >= 0
          ? `${getDaysDiff(todo.dueDate)} days left`
          : `${-getDaysDiff(todo.dueDate)} days overdue`}
        )
      </span>
      {isEditing ? (
        <button onClick={handleSave}>💾</button>
      ) : (
        <button onClick={() => setIsEditing(true)}>✏️</button>
      )}
      <button onClick={handleDelete} title="Delete" className="delete-btn">🗑️</button>
    </div>
  );
}

export default TodoItem;
