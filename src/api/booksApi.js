const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export function getBooks() {
  return request("/books");
}

export function getBookById(id) {
  return request(`/books/${encodeURIComponent(id)}`);
}

export function createBook(book) {
  return request("/books", {
    method: "POST",
    body: JSON.stringify(book),
  });
}

export function updateBook(id, book) {
  return request(`/books/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(book),
  });
}

export function deleteBook(id) {
  return request(`/books/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}
