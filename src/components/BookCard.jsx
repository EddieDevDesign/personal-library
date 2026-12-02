import { Link } from "react-router-dom";

export default function BookCard({ book }) {
  return (
    <article className="book-card">
      <h2>{book.title}</h2>

      <p>Author: {book.author}</p>
      <p>Genre: {book.genre}</p>
      <p>Status: {book.status}</p>
      <p>Rating: {book.rating}/5</p>

      <Link to={`/books/${book.id}`}>View details</Link>
    </article>
  );
}
