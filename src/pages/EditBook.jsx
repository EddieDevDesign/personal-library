import { Link, useParams, useNavigate } from "react-router-dom";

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
      <Link to={`/books/${id}`}>← Back to book</Link>

      <h1>Edit Book</h1>
      <p>Update the information in your collection.</p>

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
