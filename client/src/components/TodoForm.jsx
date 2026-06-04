import React, { useState, useEffect } from 'react';

function TodoForm({ onSubmit, editingTodo, onCancel }) {
  const [title, setTitle] = useState('');

  useEffect(() => {
    if (editingTodo) {
      setTitle(editingTodo.title);
    } else {
      setTitle('');
    }
  }, [editingTodo]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit(title.trim());
    setTitle('');
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder={editingTodo ? '修改待办事项...' : '添加新的待办事项...'}
      />
      <button type="submit">{editingTodo ? '保存' : '添加'}</button>
      {editingTodo && (
        <button type="button" className="cancel" onClick={onCancel}>取消</button>
      )}
    </form>
  );
}

export default TodoForm;
