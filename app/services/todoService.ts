const API_URL = 'http://localhost:3001/todos';

export async function getTodos() {
  const res = await fetch(API_URL, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch todos');
  return res.json();
}

export async function createTodo(data: {
  title: string;
  description?: string;
}) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteTodo(id: number) {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
}

export const updateTodo = async (
  id: number,
  data: { title: string }
) => {
  const res = await fetch(`http://localhost:3001/todos/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Update todo failed");
  }

  return res.json();
};


