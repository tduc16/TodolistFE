// app/components/TodoItem.tsx
"use client"

import { useState } from "react"
import { Todo } from "../types/todo"

interface Props {
  todo: Todo
  onDelete: (id: number) => void
  onUpdate: (id: number, title: string) => void
}

export default function TodoItem({
  todo,
  onDelete,
  onUpdate
}: Props) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(todo.title)

  const handleSave = () => {
    if (!editTitle.trim()) return
    onUpdate(todo.id, editTitle)
    setIsEditing(false)
  }

  return (
    <div className="flex items-center justify-between gap-3 p-3 border rounded-lg hover:bg-slate-50">
      
      {/* LEFT: title / input */}
      <div className="flex-1">
        {isEditing ? (
          <input
            value={editTitle}
            onChange={e => setEditTitle(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleSave()}
            className="border rounded px-2 py-1 w-full"
            autoFocus
          />
        ) : (
          <span className="text-slate-800">
            {todo.title}
          </span>
        )}
      </div>

      {/* RIGHT: actions */}
      <div className="flex items-center gap-3">
        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              className="text-green-600 hover:underline text-sm"
            >
              Lưu
            </button>
            <button
              onClick={() => {
                setIsEditing(false)
                setEditTitle(todo.title)
              }}
              className="text-slate-400 hover:underline text-sm"
            >
              Huỷ
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="text-blue-500 hover:underline text-sm"
            >
              Sửa
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="text-red-500 hover:underline text-sm"
            >
              Xoá
            </button>
          </>
        )}
      </div>
    </div>
  )
}
