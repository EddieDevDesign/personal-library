import { describe, it, expect } from "vitest";

import { renderHook, act } from "@testing-library/react";

import useBookFilters from "../hooks/useBookFilters";
import { sampleBooks } from "./fixtures";

describe("useBookFilters", () => {
  it("returns all books by default", () => {
    const { result } = renderHook(() => useBookFilters(sampleBooks));

    expect(result.current.filteredBooks).toHaveLength(6);

    expect(result.current.hasActiveFilters).toBe(false);
  });

  it("generates unique and sorted genres", () => {
    const { result } = renderHook(() => useBookFilters(sampleBooks));

    expect(result.current.genres).toEqual([
      "Absurdist Fiction",
      "Dystopian Fiction",
      "Fantasy",
      "Gothic Fiction",
    ]);
  });

  it("searches by partial author name", () => {
    const { result } = renderHook(() => useBookFilters(sampleBooks));

    act(() => {
      result.current.setSearch("Orwell");
    });

    expect(result.current.filteredBooks).toHaveLength(2);

    expect(
      result.current.filteredBooks.every(
        (book) => book.author === "George Orwell",
      ),
    ).toBe(true);
  });

  it("performs case-insensitive search", () => {
    const { result } = renderHook(() => useBookFilters(sampleBooks));

    act(() => {
      result.current.setSearch("ORWELL");
    });

    expect(result.current.filteredBooks).toHaveLength(2);
  });

  it("ignores surrounding whitespace", () => {
    const { result } = renderHook(() => useBookFilters(sampleBooks));

    act(() => {
      result.current.setSearch("  Orwell  ");
    });

    expect(result.current.filteredBooks).toHaveLength(2);
  });

  it("filters books by genre", () => {
    const { result } = renderHook(() => useBookFilters(sampleBooks));

    act(() => {
      result.current.setGenre("Gothic Fiction");
    });

    expect(result.current.filteredBooks).toHaveLength(2);

    expect(result.current.hasActiveFilters).toBe(true);
  });

  it("combines author search and genre filtering", () => {
    const { result } = renderHook(() => useBookFilters(sampleBooks));

    act(() => {
      result.current.setSearch("Orwell");
      result.current.setGenre("Dystopian Fiction");
    });

    expect(result.current.filteredBooks).toHaveLength(2);
  });

  it("returns no books when filters do not match", () => {
    const { result } = renderHook(() => useBookFilters(sampleBooks));

    act(() => {
      result.current.setSearch("Orwell");
      result.current.setGenre("Fantasy");
    });

    expect(result.current.filteredBooks).toEqual([]);
  });

  it("clears all active filters", () => {
    const { result } = renderHook(() => useBookFilters(sampleBooks));

    act(() => {
      result.current.setSearch("Orwell");
      result.current.setGenre("Dystopian Fiction");
    });

    act(() => {
      result.current.clearFilters();
    });

    expect(result.current.search).toBe("");
    expect(result.current.genre).toBe("");

    expect(result.current.filteredBooks).toHaveLength(6);

    expect(result.current.hasActiveFilters).toBe(false);
  });

  it("handles an empty collection", () => {
    const { result } = renderHook(() => useBookFilters([]));

    expect(result.current.genres).toEqual([]);

    expect(result.current.filteredBooks).toEqual([]);
  });

  it("updates genres when the collection changes", () => {
    const { result, rerender } = renderHook(
      ({ books }) => useBookFilters(books),
      {
        initialProps: {
          books: sampleBooks,
        },
      },
    );

    rerender({
      books: [
        ...sampleBooks,
        {
          id: "b007",
          title: "Dune",
          author: "Frank Herbert",
          genre: "Science Fiction",
          status: "Reading",
          rating: 4,
        },
      ],
    });

    expect(result.current.genres).toContain("Science Fiction");

    rerender({
      books: sampleBooks,
    });

    expect(result.current.genres).not.toContain("Science Fiction");
  });
});
