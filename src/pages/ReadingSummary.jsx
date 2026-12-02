import { LibraryBig, CircleCheck, BookOpen, Bookmark } from "lucide-react";

import useBooks from "../hooks/useBooks";
import FeedbackState from "../components/FeedbackState";
import StatCard from "../components/StatCard";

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
      <div className="page-heading">
        <div>
          <p className="eyebrow">Your Reading Journey</p>

          <h1>Reading Summary</h1>

          <p>A closer look at your personal collection.</p>
        </div>
      </div>

      <FeedbackState loading={loading} error={error}>
        <div className="summary-grid">
          <StatCard label="Total Books" value={total} icon={LibraryBig} />

          <StatCard
            label="Completed"
            value={completed}
            icon={CircleCheck}
            variant="completed"
          />

          <StatCard
            label="Currently Reading"
            value={reading}
            icon={BookOpen}
            variant="reading"
          />

          <StatCard
            label="Not Started"
            value={notStarted}
            icon={Bookmark}
            variant="not-started"
          />
        </div>

        <section className="reading-progress">
          <h2>Collection Progress</h2>

          <div className="progress-layout">
            <div
              className="progress-ring"
              style={{
                "--progress": `${completionRate}%`,
              }}
              role="progressbar"
              aria-label="Collection completion"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={completionRate}
            >
              <div className="progress-ring-inner">
                <span className="progress-percentage">{completionRate}%</span>

                <span className="progress-label">completed</span>
              </div>
            </div>

            <ul className="progress-legend">
              <li>
                <span className="legend-dot dot-completed" aria-hidden="true" />

                <span>Completed</span>
                <strong>{completed}</strong>
              </li>

              <li>
                <span className="legend-dot dot-reading" aria-hidden="true" />

                <span>Reading</span>
                <strong>{reading}</strong>
              </li>

              <li>
                <span
                  className="legend-dot dot-not-started"
                  aria-hidden="true"
                />

                <span>Not Started</span>
                <strong>{notStarted}</strong>
              </li>
            </ul>
          </div>

          <p className="progress-description">
            {total === 0
              ? "Add books to begin tracking your reading journey."
              : `You have completed ${completed} of your ${total} books.`}
          </p>
        </section>
      </FeedbackState>
    </main>
  );
}
