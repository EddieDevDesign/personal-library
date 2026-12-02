import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

import {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} from "../api/booksApi";

import { sampleBooks, validBook } from "./fixtures";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

function mockResponse(data, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: vi.fn().mockResolvedValue(data),
  };
}

beforeEach(() => {
  vi.stubGlobal("fetch", vi.fn());
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("Books API service", () => {
  it("retrieves the book collection", async () => {
    fetch.mockResolvedValue(mockResponse(sampleBooks));

    const result = await getBooks();

    expect(result).toEqual(sampleBooks);

    expect(fetch).toHaveBeenCalledWith(`${API_URL}/books`, expect.any(Object));
  });

  it("retrieves an individual book", async () => {
    fetch.mockResolvedValue(mockResponse(sampleBooks[0]));

    const result = await getBookById("b001");

    expect(result).toEqual(sampleBooks[0]);

    expect(fetch).toHaveBeenCalledWith(
      `${API_URL}/books/b001`,
      expect.any(Object),
    );
  });

  it("creates a book using POST", async () => {
    const newBook = {
      id: "b007",
      ...validBook,
    };

    fetch.mockResolvedValue(mockResponse(newBook, 201));

    const result = await createBook(validBook);

    expect(result).toEqual(newBook);

    expect(fetch).toHaveBeenCalledWith(
      `${API_URL}/books`,
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify(validBook),
      }),
    );
  });

  it("updates a book using PATCH", async () => {
    const changes = {
      status: "Completed",
    };

    fetch.mockResolvedValue(
      mockResponse({
        ...sampleBooks[1],
        ...changes,
      }),
    );

    const result = await updateBook("b002", changes);

    expect(result.id).toBe("b002");
    expect(result.status).toBe("Completed");

    expect(fetch).toHaveBeenCalledWith(
      `${API_URL}/books/b002`,
      expect.objectContaining({
        method: "PATCH",
        body: JSON.stringify(changes),
      }),
    );
  });

  it("deletes a book using DELETE", async () => {
    fetch.mockResolvedValue(mockResponse(null, 204));

    const result = await deleteBook("b001");

    expect(result).toBeNull();

    expect(fetch).toHaveBeenCalledWith(
      `${API_URL}/books/b001`,
      expect.objectContaining({
        method: "DELETE",
      }),
    );
  });

  it("throws an error for an unsuccessful response", async () => {
    fetch.mockResolvedValue(mockResponse(null, 500));

    await expect(getBooks()).rejects.toThrow("Request failed: 500");
  });

  it("propagates network failures", async () => {
    fetch.mockRejectedValue(new Error("Network failure"));

    await expect(getBooks()).rejects.toThrow("Network failure");
  });
});
