import { Link } from "react-router-dom";
import useBooks from "../hooks/useBooks";
import BookCard from "../components/BookCard";
import FeedbackState from "../components/FeedbackState";

export default function BookList() {
  const { books, loading, error } = useBooks();

  return (
    <main>
      <div className="page-heading">
        <div>
          <h1>My Library</h1>
          <p>Manage your personal book collection.</p>
        </div>

        <Link to="/books/new">+ Add Book</Link>
      </div>

      <FeedbackState
        loading={loading}
        error={error}
        empty={books.length === 0}
        emptyMessage="Your library is currently empty."
      >
        <div className="book-grid">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </FeedbackState>
    </main>
  );
}
