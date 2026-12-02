import { Link, useParams } from "react-router-dom";

export default function EditBook() {
  const { id } = useParams();

  return (
    <main>
      <Link to={`/books/${id}`}>← Back to book</Link>

      <h1>Edit Book</h1>
      <p>Editing book with ID: {id}</p>

      <p>Book form coming in the next development stage.</p>
    </main>
  );
}
