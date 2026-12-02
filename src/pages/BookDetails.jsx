import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";

import { ArrowLeft, Pencil, Trash2 } from "lucide-react";

import useBooks from "../hooks/useBooks";
import FeedbackState from "../components/FeedbackState";
import BookArtwork from "../components/BookArtwork";
import StatusBadge from "../components/StatusBadge";
import StarRating from "../components/StarRating";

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
      <Link to="/" className="back-link">
        <ArrowLeft size={17} aria-hidden="true" />
        Back to library
      </Link>

      <FeedbackState
        loading={loading}
        error={error}
        empty={!book}
        emptyMessage="The requested book was not found."
      >
        {book && (
          <article className="book-details">
            <div className="book-detail-layout">
              <BookArtwork genre={book.genre} />

              <div className="book-detail-content">
                <p className="eyebrow">{book.genre}</p>

                <h1>{book.title}</h1>

                <p className="detail-author">by {book.author}</p>

                <div className="detail-status">
                  <StatusBadge status={book.status} />
                  <StarRating rating={book.rating} />
                </div>

                <dl className="detail-metadata">
                  <div>
                    <dt>Author</dt>
                    <dd>{book.author}</dd>
                  </div>

                  <div>
                    <dt>Genre</dt>
                    <dd>{book.genre}</dd>
                  </div>

                  <div>
                    <dt>Reading Status</dt>
                    <dd>{book.status}</dd>
                  </div>

                  <div>
                    <dt>Personal Rating</dt>
                    <dd>{book.rating}/5</dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="book-actions">
              {!deleting && (
                <Link className="primary-button" to={`/books/${book.id}/edit`}>
                  <Pencil size={16} aria-hidden="true" />
                  Edit Book
                </Link>
              )}

              <button
                type="button"
                className="danger-button"
                onClick={handleDelete}
                disabled={deleting}
              >
                <Trash2 size={16} aria-hidden="true" />

                {deleting ? "Deleting..." : "Delete Book"}
              </button>

              {deleteError && (
                <p className="field-error" role="alert">
                  Unable to delete book: {deleteError}
                </p>
              )}
            </div>
          </article>
        )}
      </FeedbackState>
    </main>
  );
}
