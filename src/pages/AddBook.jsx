import { Link, useNavigate } from "react-router-dom";
import useBooks from "../hooks/useBooks";
import BookForm from "../components/BookForm";
import FeedbackState from "../components/FeedbackState";

export default function AddBook() {
  const { addBook, loading, error } = useBooks();
  const navigate = useNavigate();

  async function handleAddBook(bookData) {
    const newBook = await addBook(bookData);

    navigate(`/books/${newBook.id}`);
  }

  return (
    <main>
      <Link to="/">← Back to library</Link>

      <h1>Add Book</h1>
      <p>Add a new book to your personal collection.</p>

      <FeedbackState loading={loading} error={error}>
        <BookForm onSubmit={handleAddBook} submitLabel="Add Book" />
      </FeedbackState>
    </main>
  );
}
