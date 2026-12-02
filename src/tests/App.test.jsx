import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

import { render, screen, waitFor, within } from "@testing-library/react";

import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";

import App from "../App";
import BooksProvider from "../context/BooksProvider";

import * as booksApi from "../api/booksApi";

import { sampleBooks, validBook } from "./fixtures";

vi.mock("../api/booksApi", () => ({
  getBooks: vi.fn(),
  getBookById: vi.fn(),
  createBook: vi.fn(),
  updateBook: vi.fn(),
  deleteBook: vi.fn(),
}));

function renderApp(initialRoute = "/") {
  const user = userEvent.setup();

  render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <BooksProvider>
        <App />
      </BooksProvider>
    </MemoryRouter>,
  );

  return user;
}

async function fillBookForm(user, book = validBook) {
  await user.type(screen.getByLabelText(/book title/i), book.title);

  await user.type(screen.getByLabelText(/author/i), book.author);

  await user.type(screen.getByLabelText(/^genre/i), book.genre);

  await user.selectOptions(
    screen.getByLabelText(/reading status/i),
    book.status,
  );

  await user.type(
    screen.getByLabelText(/personal rating/i),
    String(book.rating),
  );
}

beforeEach(() => {
  vi.resetAllMocks();

  booksApi.getBooks.mockResolvedValue(structuredClone(sampleBooks));
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("Personal Library application", () => {
  it("loads and displays the book collection", async () => {
    renderApp();

    expect(
      await screen.findByRole("heading", {
        name: "Frankenstein",
      }),
    ).toBeInTheDocument();

    expect(screen.getByText("Showing 6 of 6 books")).toBeInTheDocument();

    expect(booksApi.getBooks).toHaveBeenCalled();
  });

  it("displays an individual book's details", async () => {
    const user = renderApp();

    const detailsLink = await screen.findByRole("link", {
      name: "View details for Frankenstein",
    });

    await user.click(detailsLink);

    expect(
      await screen.findByRole("heading", {
        name: "Frankenstein",
        level: 1,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", {
        name: "Edit Book",
      }),
    ).toBeInTheDocument();
  });

  it("creates a new book and displays its details", async () => {
    const newBook = {
      id: "b007",
      ...validBook,
    };

    booksApi.createBook.mockResolvedValue(newBook);

    const user = renderApp("/books/new");

    await screen.findByLabelText(/book title/i);

    await fillBookForm(user);

    await user.click(
      screen.getByRole("button", {
        name: "Add Book",
      }),
    );

    expect(
      await screen.findByRole("heading", {
        name: validBook.title,
        level: 1,
      }),
    ).toBeInTheDocument();

    expect(booksApi.createBook).toHaveBeenCalledWith(validBook);
  });

  it("rejects invalid form input", async () => {
    const user = renderApp("/books/new");

    await screen.findByLabelText(/book title/i);

    await user.click(
      screen.getByRole("button", {
        name: "Add Book",
      }),
    );

    expect(screen.getByText("Book title is required.")).toBeInTheDocument();

    expect(screen.getByText("Author is required.")).toBeInTheDocument();

    expect(screen.getByText("Genre is required.")).toBeInTheDocument();

    expect(
      screen.getByText("Personal rating is required."),
    ).toBeInTheDocument();

    expect(booksApi.createBook).not.toHaveBeenCalled();
  });

  it("prevents submission of a rating above five", async () => {
    const user = renderApp("/books/new");

    await screen.findByLabelText(/book title/i);

    await fillBookForm(user, {
      ...validBook,
      rating: 6,
    });

    await user.click(
      screen.getByRole("button", {
        name: "Add Book",
      }),
    );

    expect(
      screen.getByText("Rating must be a whole number between 1 and 5."),
    ).toBeInTheDocument();

    expect(booksApi.createBook).not.toHaveBeenCalled();
  });

  it("updates an existing book", async () => {
    const updatedBook = {
      ...sampleBooks[0],
      rating: 4,
    };

    booksApi.updateBook.mockResolvedValue(updatedBook);

    const user = renderApp("/books/b001/edit");

    const ratingInput = await screen.findByLabelText(/personal rating/i);

    expect(ratingInput).toHaveValue(5);

    await user.clear(ratingInput);
    await user.type(ratingInput, "4");

    await user.click(
      screen.getByRole("button", {
        name: "Save Changes",
      }),
    );

    expect(
      await screen.findByRole("img", {
        name: "Rating: 4 out of 5 stars",
      }),
    ).toBeInTheDocument();

    expect(booksApi.updateBook).toHaveBeenCalledWith(
      "b001",
      expect.objectContaining({
        rating: 4,
      }),
    );
  });

  it("deletes a book after confirmation", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(true);

    booksApi.deleteBook.mockResolvedValue(null);

    const user = renderApp("/books/b001");

    const deleteButton = await screen.findByRole("button", {
      name: "Delete Book",
    });

    await user.click(deleteButton);

    expect(await screen.findByText("Showing 5 of 5 books")).toBeInTheDocument();

    expect(
      screen.queryByRole("heading", {
        name: "Frankenstein",
      }),
    ).not.toBeInTheDocument();

    expect(booksApi.deleteBook).toHaveBeenCalledWith("b001");
  });

  it("preserves a book when deletion is cancelled", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(false);

    const user = renderApp("/books/b001");

    const deleteButton = await screen.findByRole("button", {
      name: "Delete Book",
    });

    await user.click(deleteButton);

    expect(
      screen.getByRole("heading", {
        name: "Frankenstein",
        level: 1,
      }),
    ).toBeInTheDocument();

    expect(booksApi.deleteBook).not.toHaveBeenCalled();
  });

  it("filters books by author", async () => {
    const user = renderApp();

    const searchInput = await screen.findByRole("searchbox", {
      name: /search by author/i,
    });

    await user.type(searchInput, "Orwell");

    expect(screen.getByText("Showing 2 of 6 books")).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        name: "1984",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", {
        name: "Animal Farm",
      }),
    ).toBeInTheDocument();

    expect(
      screen.queryByRole("heading", {
        name: "Frankenstein",
      }),
    ).not.toBeInTheDocument();
  });

  it("displays a no-results message when filters do not match", async () => {
    const user = renderApp();

    const searchInput = await screen.findByRole("searchbox", {
      name: /search by author/i,
    });

    await user.type(searchInput, "xyz123");

    expect(
      screen.getByRole("heading", {
        name: "No matching books",
      }),
    ).toBeInTheDocument();

    expect(screen.getByText("Showing 0 of 6 books")).toBeInTheDocument();
  });

  it("displays an empty-library message", async () => {
    booksApi.getBooks.mockResolvedValue([]);

    renderApp();

    expect(
      await screen.findByRole("heading", {
        name: "Your library is currently empty.",
      }),
    ).toBeInTheDocument();
  });

  it("displays an error when loading books fails", async () => {
    booksApi.getBooks.mockRejectedValue(new Error("Network failure"));

    renderApp();

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Unable to load books",
    );

    expect(screen.getByText("Network failure")).toBeInTheDocument();
  });

  it("displays a loading state before the API responds", async () => {
    let resolveRequest;

    booksApi.getBooks.mockReturnValue(
      new Promise((resolve) => {
        resolveRequest = resolve;
      }),
    );

    renderApp();

    expect(
      screen.getByRole("heading", {
        name: "Loading your library",
      }),
    ).toBeInTheDocument();

    resolveRequest(sampleBooks);

    expect(
      await screen.findByRole("heading", {
        name: "Frankenstein",
      }),
    ).toBeInTheDocument();
  });

  it("preserves form input when saving fails", async () => {
    booksApi.createBook.mockRejectedValue(new Error("Network failure"));

    const user = renderApp("/books/new");

    await screen.findByLabelText(/book title/i);

    await fillBookForm(user);

    await user.click(
      screen.getByRole("button", {
        name: "Add Book",
      }),
    );

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Unable to save book",
    );

    expect(screen.getByLabelText(/book title/i)).toHaveValue(validBook.title);

    await waitFor(() => {
      expect(
        screen.getByRole("button", {
          name: "Add Book",
        }),
      ).toBeEnabled();
    });
  });

  it("increases the completed count when a book is completed", async () => {
    const updatedBook = {
      ...sampleBooks[1],
      status: "Completed",
    };

    booksApi.updateBook.mockResolvedValue(updatedBook);

    const user = renderApp("/summary");

    await screen.findByRole("heading", {
      name: "Completed",
      exact: true,
    });

    function getCompletedCard() {
      return screen
        .getByRole("heading", {
          name: "Completed",
          exact: true,
        })
        .closest("article");
    }

    expect(within(getCompletedCard()).getByText("2")).toBeInTheDocument();

    expect(
      screen.getByRole("progressbar", {
        name: "Collection completion",
      }),
    ).toHaveAttribute("aria-valuenow", "33");

    await user.click(
      screen.getByRole("link", {
        name: "My Library",
      }),
    );

    await user.click(
      await screen.findByRole("link", {
        name: "View details for The Hobbit",
      }),
    );

    await user.click(
      screen.getByRole("link", {
        name: "Edit Book",
      }),
    );

    const statusInput = await screen.findByLabelText(/reading status/i);

    expect(statusInput).toHaveValue("Reading");

    await user.selectOptions(statusInput, "Completed");

    await user.click(
      screen.getByRole("button", {
        name: "Save Changes",
      }),
    );

    await screen.findByRole("heading", {
      name: "The Hobbit",
      level: 1,
    });

    await user.click(
      screen.getByRole("link", {
        name: "Reading Summary",
      }),
    );

    expect(within(getCompletedCard()).getByText("3")).toBeInTheDocument();

    expect(
      screen.getByRole("progressbar", {
        name: "Collection completion",
      }),
    ).toHaveAttribute("aria-valuenow", "50");

    expect(booksApi.updateBook).toHaveBeenCalledWith(
      "b002",
      expect.objectContaining({
        status: "Completed",
      }),
    );
  });

  it("displays a message for a nonexistent book", async () => {
    renderApp("/books/invalid");

    expect(
      await screen.findByRole("heading", {
        name: "The requested book was not found.",
      }),
    ).toBeInTheDocument();
  });

  it("displays the 404 page for an invalid route", () => {
    renderApp("/invalid");

    expect(
      screen.getByRole("heading", {
        name: "Page Not Found",
      }),
    ).toBeInTheDocument();
  });
});
