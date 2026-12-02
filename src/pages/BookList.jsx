import { Link } from "react-router-dom";

import useBooks from "../hooks/useBooks";
import useBookFilters from "../hooks/useBookFilters";

import BookCard from "../components/BookCard";
import FeedbackState from "../components/FeedbackState";
import SearchBar from "../components/SearchBar";
import GenreFilter from "../components/GenreFilter";

import { Plus, SearchX } from "lucide-react";

export default function BookList() {
  const { books, loading, error } = useBooks();

  const {
    search,
    setSearch,
    genre,
    setGenre,
    genres,
    filteredBooks,
    hasActiveFilters,
    clearFilters,
  } = useBookFilters(books);

  return (
    <main>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Your Personal Collection</p>

          <h1>My Library</h1>

          <p>Manage your personal book collection.</p>
        </div>

        <Link to="/books/new" className="primary-button">
          <Plus size={18} aria-hidden="true" />
          Add Book
        </Link>
      </div>

      <FeedbackState
        loading={loading}
        error={error}
        empty={books.length === 0}
        emptyMessage="Your library is currently empty."
      >
        <section className="library-filters" aria-label="Library filters">
          <SearchBar value={search} onChange={setSearch} />

          <GenreFilter genres={genres} value={genre} onChange={setGenre} />

          <button
            type="button"
            className="secondary-button"
            onClick={clearFilters}
            disabled={!hasActiveFilters}
          >
            Clear Filters
          </button>
        </section>

        <div className="results-info">
          <p role="status">
            Showing {filteredBooks.length} of {books.length} books
          </p>
        </div>

        {filteredBooks.length === 0 ? (
          <section className="empty-results">
            <div className="feedback-icon">
              <SearchX size={28} aria-hidden="true" />
            </div>

            <h2>No matching books</h2>

            <p>Try changing your search or genre filter.</p>

            <button
              type="button"
              className="secondary-button"
              onClick={clearFilters}
            >
              Clear Filters
            </button>
          </section>
        ) : (
          <div className="book-grid">
            {filteredBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        )}
      </FeedbackState>
    </main>
  );
}
