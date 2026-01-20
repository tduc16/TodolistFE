"use client";

import { useEffect, useState } from "react";
import {
  getTodos,
  createTodo,
  deleteTodo,
  updateTodo,
} from "./services/todoService";

import { FiEdit, FiTrash2 } from "react-icons/fi";

export default function HomePage() {
  const [todos, setTodos] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState<any>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editTitle, setEditTitle] = useState("");

  const loadTodos = async () => {
    const data = await getTodos();
    setTodos(data);
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const handleAdd = async () => {
    if (!title.trim()) return;
    await createTodo({ title });
    setTitle("");
    loadTodos();
  };

  return (
    <main className="container">
      <h1> Todo List</h1>

      <div className="add-todo">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nhập công việc..."
        />
        <button onClick={handleAdd}>Thêm</button>
      </div>

      <div className="todo-list">
        {todos.map((todo) => (
          <div key={todo.id} className="todo-item">
            <span>{todo.title}</span>

            <div className="todo-actions">
              <button
                title="Sửa"
                className="edit-btn"
                onClick={() => {
                  setSelectedTodo(todo);
                  setEditTitle(todo.title);
                  setShowEditModal(true);
                }}
              >
                <FiEdit />
              </button>

              <button
                title="Xóa"
                className="delete-btn"
                onClick={() => {
                  setSelectedTodo(todo);
                  setShowDeleteModal(true);
                }}
              >
                <FiTrash2 />
              </button>
            </div>
          </div>
        ))}
      </div>

      {showDeleteModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Xác nhận xóa</h3>
            <p>
              Bạn có chắc muốn xóa công việc{" "}
              <strong>{selectedTodo?.title}</strong> không?
            </p>

            <div className="modal-actions">
              <button
                className="cancel-btn"
                onClick={() => {
                  setShowDeleteModal(false);
                  setSelectedTodo(null);
                }}
              >
                Hủy
              </button>

              <button
                className="confirm-delete-btn"
                onClick={async () => {
                  await deleteTodo(selectedTodo.id);
                  setShowDeleteModal(false);
                  setSelectedTodo(null);
                  loadTodos();
                }}
              >
                Xóa
              </button>
            </div>
          </div>
        </div>
      )}
      {showEditModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Sửa công việc</h3>

            <input
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                marginTop: "10px",
              }}
            />

            <div className="modal-actions">
              <button
                className="cancel-btn"
                onClick={() => {
                  setShowEditModal(false);
                  setSelectedTodo(null);
                }}
              >
                Hủy
              </button>

              <button
                className="confirm-delete-btn"
                onClick={async () => {
                  if (!editTitle.trim()) return;

                  await updateTodo(selectedTodo.id, {
                    title: editTitle,
                  });

                  setShowEditModal(false);
                  setSelectedTodo(null);
                  loadTodos();
                }}
              >
                Lưu
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
