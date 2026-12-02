import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import BookArtwork from "./BookArtwork";
import StatusBadge from "./StatusBadge";
import StarRating from "./StarRating";

export default function BookCard({ book }) {
  return (
    <article className="book-card">
      <BookArtwork genre={book.genre} />

      <div className="book-card-content">
        <p className="book-genre">{book.genre}</p>

        <h2 className="book-title">{book.title}</h2>

        <p className="book-author">{book.author}</p>

        <div className="book-meta">
          <StatusBadge status={book.status} />
          <StarRating rating={book.rating} />
        </div>

        <Link
          className="book-card-link"
          to={`/books/${book.id}`}
          aria-label={`View details for ${book.title}`}
        >
          View details
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
