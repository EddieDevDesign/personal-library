import { useState } from "react";

import { Link, useParams, useNavigate } from "react-router-dom";

import useBooks from "../hooks/useBooks";
import FeedbackState from "../components/FeedbackState";

export default function BookDetails() {
  const { id } = useParams();

  const { books, loading, error, removeBook } = useBooks();

  const navigate = useNavigate();

  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  const book = books.find((item) => item.id === id);

  async function handleDelete() {
    if (!book || deleting) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete "${book.title}"?`,
    );

    if (!confirmed) return;

    setDeleting(true);
    setDeleteError(null);

    try {
      await removeBook(id);
      navigate("/", { replace: true });
    } catch (err) {
      setDeleteError(err.message);
    } finally {
      setDeleting(false);
    }
  }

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

            <div className="book-actions">
              {!deleting && (
                <Link className="primary-button" to={`/books/${book.id}/edit`}>
                  Edit Book
                </Link>
              )}

              <button
                type="button"
                className="danger-button"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? "Deleting..." : "Delete Book"}
              </button>
            </div>

            {deleteError && (
              <p className="field-error" role="alert">
                Unable to delete book: {deleteError}
              </p>
            )}
          </article>
        )}
      </FeedbackState>
    </main>
  );
}
