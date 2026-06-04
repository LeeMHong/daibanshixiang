import React from 'react';

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  return (
    <li className="todo-item">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id, !todo.completed)}
      />
      <span className={`title ${todo.completed ? 'completed' : ''}`}>
        {todo.title}
      </span>
      <div className="actions">
        <button className="edit-btn" onClick={() => onEdit(todo)}>编辑</button>
        <button className="delete-btn" onClick={() => onDelete(todo.id)}>删除</button>
      </div>
    </li>
  );
}

export default TodoItem;
