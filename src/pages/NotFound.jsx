import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main>
      <section className="not-found">
        <div className="error-code" aria-hidden="true">
          404
        </div>

        <h1>Page Not Found</h1>

        <p>
          It seems this chapter is missing. The page you requested does not
          exist.
        </p>

        <Link to="/" className="primary-button">
          <ArrowLeft size={17} aria-hidden="true" />
          Return to library
        </Link>
      </section>
    </main>
  );
}
