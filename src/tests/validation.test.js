import { describe, it, expect } from "vitest";

import { validateBook } from "../utils/validation";
import { validBook } from "./fixtures";

describe("Book validation", () => {
  it("accepts a valid book", () => {
    expect(validateBook(validBook)).toEqual({});
  });

  it("rejects an empty title", () => {
    const errors = validateBook({
      ...validBook,
      title: "",
    });

    expect(errors.title).toBe("Book title is required.");
  });

  it("rejects a whitespace-only title", () => {
    const errors = validateBook({
      ...validBook,
      title: "   ",
    });

    expect(errors.title).toBeDefined();
  });

  it("rejects an empty author", () => {
    const errors = validateBook({
      ...validBook,
      author: "",
    });

    expect(errors.author).toBe("Author is required.");
  });

  it("rejects an empty genre", () => {
    const errors = validateBook({
      ...validBook,
      genre: "",
    });

    expect(errors.genre).toBe("Genre is required.");
  });

  it("rejects an invalid reading status", () => {
    const errors = validateBook({
      ...validBook,
      status: "Unknown",
    });

    expect(errors.status).toBeDefined();
  });

  it("rejects an empty rating", () => {
    const errors = validateBook({
      ...validBook,
      rating: "",
    });

    expect(errors.rating).toBe("Personal rating is required.");
  });

  it.each([0, -1, 6, 10, 2.5, "abc"])(
    "rejects invalid rating: %s",
    (rating) => {
      const errors = validateBook({
        ...validBook,
        rating,
      });

      expect(errors.rating).toBe(
        "Rating must be a whole number between 1 and 5.",
      );
    },
  );

  it.each([1, 2, 3, 4, 5])("accepts valid rating: %s", (rating) => {
    const errors = validateBook({
      ...validBook,
      rating,
    });

    expect(errors.rating).toBeUndefined();
  });
});
