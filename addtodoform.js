import React, { useState } from "react";

function AddTodoForm({ addTodo, categories }) {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [category, setCategory] = useState("");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return alert("TODO text is required.");
    if (!category.trim()) return alert("Category is required.");
    if (!dueDate) return alert("Due date is required.");

    const newTodo = {
      id: Date.now(),
      text,
      priority,
      category,
      dueDate,
      completed: false,
    };
    addTodo(newTodo);
    setText("");
    setCategory("");
    setDueDate("");
    setPriority("Medium");
  };

  return (
    <form onSubmit={handleSubmit} className="add-form">
      <input
        type="text"
        value={text}
        placeholder="Enter TODO..."
        onChange={(e) => setText(e.target.value)}
      />
      <input
        type="text"
        value={category}
        placeholder="Category (e.g., Work)"
        onChange={(e) => setCategory(e.target.value)}
        list="category-list"
      />
      <datalist id="category-list">
        {categories.map((c, i) => (
          <option key={i} value={c} />
        ))}
      </datalist>
      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>
      <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
      <button type="submit">➕ Add</button>
    </form>
  );
}

export default AddTodoForm;
