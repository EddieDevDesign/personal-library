import { useState } from "react";
import { EMPTY_BOOK, READING_STATUSES } from "../utils/constants";
import { validateBook } from "../utils/validation";

export default function BookForm({
  initialValues = EMPTY_BOOK,
  onSubmit,
  submitLabel = "Save Book",
}) {
  const [values, setValues] = useState({
    ...initialValues,
    rating: String(initialValues.rating),
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;

    setValues((previousValues) => ({
      ...previousValues,
      [name]: value,
    }));

    setErrors((previousErrors) => ({
      ...previousErrors,
      [name]: undefined,
    }));

    setSubmitError(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (submitting) return;

    const validationErrors = validateBook(values);

    setErrors(validationErrors);
    setSubmitError(null);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const bookData = {
      title: values.title.trim(),
      author: values.author.trim(),
      genre: values.genre.trim(),
      status: values.status,
      rating: Number(values.rating),
    };

    setSubmitting(true);

    try {
      await onSubmit(bookData);
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="book-form" onSubmit={handleSubmit} noValidate>
      {["title", "author", "genre"].map((field) => (
        <div className="form-group" key={field}>
          <label htmlFor={field}>
            {field === "title"
              ? "Book Title"
              : field === "author"
                ? "Author"
                : "Genre"}{" "}
            *
          </label>

          <input
            id={field}
            name={field}
            type="text"
            value={values[field]}
            onChange={handleChange}
            required
            disabled={submitting}
            aria-invalid={Boolean(errors[field])}
            aria-describedby={errors[field] ? `${field}-error` : undefined}
          />

          {errors[field] && (
            <span id={`${field}-error`} className="field-error" role="alert">
              {errors[field]}
            </span>
          )}
        </div>
      ))}

      <div className="form-group">
        <label htmlFor="status">Reading Status *</label>

        <select
          id="status"
          name="status"
          value={values.status}
          onChange={handleChange}
          required
          disabled={submitting}
          aria-invalid={Boolean(errors.status)}
          aria-describedby={errors.status ? "status-error" : undefined}
        >
          {READING_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>

        {errors.status && (
          <span id="status-error" className="field-error" role="alert">
            {errors.status}
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="rating">Personal Rating (1–5) *</label>

        <input
          id="rating"
          name="rating"
          type="number"
          min="1"
          max="5"
          step="1"
          value={values.rating}
          onChange={handleChange}
          required
          disabled={submitting}
          aria-invalid={Boolean(errors.rating)}
          aria-describedby={errors.rating ? "rating-error" : undefined}
        />

        {errors.rating && (
          <span id="rating-error" className="field-error" role="alert">
            {errors.rating}
          </span>
        )}
      </div>

      {submitError && (
        <p className="field-error" role="alert">
          Unable to save book: {submitError}
        </p>
      )}

      <button className="primary-button" type="submit" disabled={submitting}>
        {submitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
