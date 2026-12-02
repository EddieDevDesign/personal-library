import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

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
      <Link to="/" className="back-link">
        <ArrowLeft size={17} aria-hidden="true" />
        Back to library
      </Link>

      <div className="page-heading">
        <div>
          <p className="eyebrow">Grow Your Collection</p>

          <h1>Add Book</h1>

          <p>Add a new book to your personal collection.</p>
        </div>
      </div>

      <FeedbackState loading={loading} error={error}>
        <BookForm onSubmit={handleAddBook} submitLabel="Add Book" />
      </FeedbackState>
    </main>
  );
}
