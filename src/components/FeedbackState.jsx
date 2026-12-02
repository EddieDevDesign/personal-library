export default function FeedbackState({
  loading,
  error,
  empty = false,
  emptyMessage = "No books found.",
  children,
}) {
  if (loading) {
    return <p role="status">Loading books...</p>;
  }

  if (error) {
    return <p role="alert">Unable to load books: {error}</p>;
  }

  if (empty) {
    return <p>{emptyMessage}</p>;
  }

  return children;
}
