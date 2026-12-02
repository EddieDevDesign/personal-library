import { useEffect, useState } from "react";
import { BooksContext } from "./BooksContext";

import { getBooks, createBook, updateBook, deleteBook } from "../api/booksApi";

export default function BooksProvider({ children }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadBooks() {
      try {
        const data = await getBooks();

        if (active) {
          setBooks(data);
        }
      } catch (err) {
        if (active) {
          setError(err.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadBooks();

    return () => {
      active = false;
    };
  }, []);

  async function addBook(bookData) {
    const newBook = await createBook(bookData);

    setBooks((previousBooks) => [...previousBooks, newBook]);

    return newBook;
  }

  async function editBook(id, bookData) {
    const updatedBook = await updateBook(id, bookData);

    setBooks((previousBooks) =>
      previousBooks.map((book) => (book.id === id ? updatedBook : book)),
    );

    return updatedBook;
  }

  async function removeBook(id) {
    await deleteBook(id);

    setBooks((previousBooks) => previousBooks.filter((book) => book.id !== id));
  }

  return (
    <BooksContext.Provider
      value={{
        books,
        loading,
        error,
        addBook,
        editBook,
        removeBook,
      }}
    >
      {children}
    </BooksContext.Provider>
  );
}
