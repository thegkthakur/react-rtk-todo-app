import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  addTodo,
  editTodo,
  removeTodo,
  toggleComplete,
} from "./features/todo/todoSlice";
import "./app.css";

function App() {
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");
  const [filter, setFilter] = useState("all");

  const todos = useSelector((state) => state.todos.list);
  const dispatch = useDispatch();

  const handleAddTodo = () => {
    if (text.trim() === "") return;
    dispatch(addTodo(text));
    setText("");
  };

  const handleEdit = (todo) => {
    setEditId(todo.id);
    setEditText(todo.text);
  };

  const handleUpdate = (id) => {
    if (editText.trim() === "") return;
    dispatch(editTodo({ id, newText: editText }));
    setEditId(null);
    setEditText("");
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "completed") return todo.completed;
    if (filter === "pending") return !todo.completed;
    return true; // 'all'
  });

  const sortedTodos = [...filteredTodos].sort(
    (a, b) => a.completed - b.completed
  );

  return (
    <div className="todo-container">
      <h2>Todo Application </h2>
      <div className="input-container">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add Todo"
        />
        <button onClick={handleAddTodo}>Add Todo</button>
      </div>

      <div className="filter-buttons">
        <button
          className={filter === "All" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          onClick={() => setFilter("pending")}
          className={filter === "Pending" ? "active" : ""}
        >
          Pending
        </button>
        <button
          onClick={() => setFilter("completed")}
          className={filter === "Completed" ? "active" : ""}
        >
          Completed
        </button>
      </div>

      <ul className="todo-list">
        {sortedTodos.map((t) => (
          <li key={t.id} className="todo-item">
            {editId === t.id ? (
              <>
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button onClick={() => handleUpdate(t.id)}>Save</button>
                <button onClick={() => setEditId(null)}>Cancel</button>
              </>
            ) : (
              <>
                <span className={`todo-text ${t.completed ? "completed" : ""}`}>
                  {t.text}
                </span>
                <div className="todo-actions">
                  <button className="edit" onClick={() => handleEdit(t)}>
                    Edit 🖊️
                  </button>
                  <button
                    className="remove"
                    onClick={() => dispatch(removeTodo(t.id))}
                  >
                    Remove
                  </button>
                  <button
                    className={t.completed ? "undo" : "complete"}
                    onClick={() => dispatch(toggleComplete(t.id))}
                  >
                    {t.completed ? "Undo" : "Completed"}
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
