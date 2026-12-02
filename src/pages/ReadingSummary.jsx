import useBooks from "../hooks/useBooks";
import FeedbackState from "../components/FeedbackState";

export default function ReadingSummary() {
  const { books, loading, error } = useBooks();

  const total = books.length;

  const completed = books.filter((book) => book.status === "Completed").length;

  const reading = books.filter((book) => book.status === "Reading").length;

  const notStarted = books.filter(
    (book) => book.status === "Not Started",
  ).length;

  const completionRate =
    total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <main>
      <h1>Reading Summary</h1>
      <p>Track your reading progress.</p>

      <FeedbackState loading={loading} error={error}>
        <div className="summary-grid">
          <article className="stat-card">
            <h2>Total Books</h2>
            <p>{total}</p>
          </article>

          <article className="stat-card">
            <h2>Completed</h2>
            <p>{completed}</p>
          </article>

          <article className="stat-card">
            <h2>Currently Reading</h2>
            <p>{reading}</p>
          </article>

          <article className="stat-card">
            <h2>Not Started</h2>
            <p>{notStarted}</p>
          </article>
        </div>

        <section className="reading-progress">
          <h2>Collection Progress</h2>

          <progress
            value={completionRate}
            max="100"
            aria-label="Collection completion"
          />

          <p>{completionRate}% completed</p>
        </section>
      </FeedbackState>
    </main>
  );
}
