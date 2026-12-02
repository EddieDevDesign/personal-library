import { LoaderCircle, CircleAlert, BookOpen } from "lucide-react";

export default function FeedbackState({
  loading,
  error,
  empty = false,
  emptyMessage = "No books found.",
  children,
}) {
  if (loading) {
    return (
      <div className="feedback-state" role="status">
        <div className="feedback-icon">
          <LoaderCircle size={28} className="spinner" aria-hidden="true" />
        </div>

        <h2>Loading your library</h2>
        <p>Retrieving your book collection...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="feedback-state feedback-error" role="alert">
        <div className="feedback-icon">
          <CircleAlert size={28} aria-hidden="true" />
        </div>

        <h2>Unable to load books</h2>

        <p>Check your connection and make sure the API server is running.</p>

        <p>{error}</p>

        <button
          type="button"
          className="secondary-button"
          onClick={() => window.location.reload()}
        >
          Try Again
        </button>
      </div>
    );
  }

  if (empty) {
    return (
      <div className="feedback-state">
        <div className="feedback-icon">
          <BookOpen size={28} aria-hidden="true" />
        </div>

        <h2>{emptyMessage}</h2>
      </div>
    );
  }

  return children;
}
