import { READING_STATUSES } from "./constants";

export function validateBook(book) {
  const errors = {};

  if (!book.title.trim()) {
    errors.title = "Book title is required.";
  }

  if (!book.author.trim()) {
    errors.author = "Author is required.";
  }

  if (!book.genre.trim()) {
    errors.genre = "Genre is required.";
  }

  if (!READING_STATUSES.includes(book.status)) {
    errors.status = "Select a valid reading status.";
  }

  const rating = Number(book.rating);

  if (String(book.rating).trim() === "") {
    errors.rating = "Personal rating is required.";
  } else if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    errors.rating = "Rating must be a whole number between 1 and 5.";
  }

  return errors;
}
