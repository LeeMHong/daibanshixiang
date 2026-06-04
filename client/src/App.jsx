import React, { useState, useEffect } from 'react';
import TodoList from './components/TodoList';
import TodoForm from './components/TodoForm';
import { getTodos, createTodo, updateTodo, deleteTodo } from './api/todos';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [editingTodo, setEditingTodo] = useState(null);

  useEffect(() => {
    loadTodos();
  }, []);

  async function loadTodos() {
    const data = await getTodos();
    setTodos(data);
  }

  async function handleCreate(title) {
    const newTodo = await createTodo(title);
    setTodos([...todos, newTodo]);
  }

  async function handleUpdate(id, updates) {
    const updated = await updateTodo(id, updates);
    setTodos(todos.map(t => t.id === id ? updated : t));
    setEditingTodo(null);
  }

  async function handleDelete(id) {
    await deleteTodo(id);
    setTodos(todos.filter(t => t.id !== id));
  }

  function handleEdit(todo) {
    setEditingTodo(todo);
  }

  function handleCancelEdit() {
    setEditingTodo(null);
  }

  return (
    <div className="app">
      <h1>待办事项</h1>
      <TodoForm
        onSubmit={editingTodo ? (title) => handleUpdate(editingTodo.id, { title }) : handleCreate}
        editingTodo={editingTodo}
        onCancel={handleCancelEdit}
      />
      <TodoList
        todos={todos}
        onToggle={(id, completed) => handleUpdate(id, { completed })}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />
    </div>
  );
}

export default App;
