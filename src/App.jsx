import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import BookList from "./pages/BookList";
import BookDetails from "./pages/BookDetails";
import AddBook from "./pages/AddBook";
import EditBook from "./pages/EditBook";
import ReadingSummary from "./pages/ReadingSummary";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<BookList />} />

        <Route path="/books/new" element={<AddBook />} />

        <Route path="/books/:id" element={<BookDetails />} />

        <Route path="/books/:id/edit" element={<EditBook />} />

        <Route path="/summary" element={<ReadingSummary />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
