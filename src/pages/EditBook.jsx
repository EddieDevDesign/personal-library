import { Link, useParams, useNavigate } from "react-router-dom";

import { ArrowLeft } from "lucide-react";

import useBooks from "../hooks/useBooks";
import BookForm from "../components/BookForm";
import FeedbackState from "../components/FeedbackState";

export default function EditBook() {
  const { id } = useParams();

  const { books, loading, error, editBook } = useBooks();

  const navigate = useNavigate();

  const book = books.find((item) => item.id === id);

  async function handleEditBook(bookData) {
    await editBook(id, bookData);
    navigate(`/books/${id}`);
  }

  return (
    <main>
      <Link to={`/books/${id}`} className="back-link">
        <ArrowLeft size={17} aria-hidden="true" />
        Back to book
      </Link>

      <div className="page-heading">
        <div>
          <p className="eyebrow">Manage Your Collection</p>

          <h1>Edit Book</h1>

          <p>Update the information in your collection.</p>
        </div>
      </div>

      <FeedbackState
        loading={loading}
        error={error}
        empty={!book}
        emptyMessage="The requested book was not found."
      >
        {book && (
          <BookForm
            key={book.id}
            initialValues={book}
            onSubmit={handleEditBook}
            submitLabel="Save Changes"
          />
        )}
      </FeedbackState>
    </main>
  );
}
