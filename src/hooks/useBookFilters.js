import { useState } from "react";

export default function useBookFilters(books) {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");

  const genres = [...new Set(books.map((book) => book.genre))].sort((a, b) =>
    a.localeCompare(b),
  );

  const normalizedSearch = search.trim().toLowerCase();

  const filteredBooks = books.filter((book) => {
    const matchesAuthor = book.author.toLowerCase().includes(normalizedSearch);

    const matchesGenre = genre === "" || book.genre === genre;

    return matchesAuthor && matchesGenre;
  });

  const hasActiveFilters = normalizedSearch !== "" || genre !== "";

  function clearFilters() {
    setSearch("");
    setGenre("");
  }

  return {
    search,
    setSearch,
    genre,
    setGenre,
    genres,
    filteredBooks,
    hasActiveFilters,
    clearFilters,
  };
}
