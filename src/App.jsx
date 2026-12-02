import { useEffect, useState } from "react";
import { getBooks } from "./api/booksApi";

function App() {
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

  return (
    <main>
      <h1>Personal Library</h1>
      <p>Organize your books and track your reading progress.</p>

      {loading ? (
        <p role="status">Loading books...</p>
      ) : error ? (
        <p role="alert">Unable to load books: {error}</p>
      ) : books.length === 0 ? (
        <p>Your library is currently empty.</p>
      ) : (
        <ul>
          {books.map((book) => (
            <li key={book.id}>
              <strong>{book.title}</strong> — {book.author}
              {" | "}
              {book.status}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default App;
