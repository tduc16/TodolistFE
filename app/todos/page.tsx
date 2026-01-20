'use client';

import { useEffect, useState } from 'react';
import { getTodos, createTodo, deleteTodo } from '../services/todoService';

export default function TodoPage() {
  const [todos, setTodos] = useState<any[]>([]);
  const [title, setTitle] = useState('');

  const loadTodos = async () => {
    const data = await getTodos();
    setTodos(data);
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const handleAdd = async () => {
    if (!title) return;
    await createTodo({ title });
    setTitle('');
    loadTodos();
  };

  const handleDelete = async (id: number) => {
    await deleteTodo(id);
    loadTodos();
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>📝 Todo List</h1>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Nhập công việc..."
      />
      <button onClick={handleAdd}>Thêm</button>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.title}
            <button onClick={() => handleDelete(todo.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
