import { Link, useParams } from "react-router-dom";
import useBooks from "../hooks/useBooks";
import FeedbackState from "../components/FeedbackState";

export default function BookDetails() {
  const { id } = useParams();
  const { books, loading, error } = useBooks();

  const book = books.find((item) => item.id === id);

  return (
    <main>
      <Link to="/">← Back to library</Link>

      <FeedbackState
        loading={loading}
        error={error}
        empty={!book}
        emptyMessage="The requested book was not found."
      >
        {book && (
          <article className="book-details">
            <h1>{book.title}</h1>

            <dl>
              <dt>Author</dt>
              <dd>{book.author}</dd>

              <dt>Genre</dt>
              <dd>{book.genre}</dd>

              <dt>Reading status</dt>
              <dd>{book.status}</dd>

              <dt>Personal rating</dt>
              <dd>{book.rating}/5</dd>
            </dl>

            <Link to={`/books/${book.id}/edit`}>Edit Book</Link>
          </article>
        )}
      </FeedbackState>
    </main>
  );
}
