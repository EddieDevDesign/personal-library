import { NavLink } from "react-router-dom";

import { BookOpen, LibraryBig, Plus, ChartNoAxesColumn } from "lucide-react";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="brand">
          <span className="brand-icon">
            <BookOpen size={23} aria-hidden="true" />
          </span>

          <span>Personal Library</span>
        </NavLink>

        <nav aria-label="Main navigation">
          <NavLink to="/" end>
            <LibraryBig size={17} aria-hidden="true" />
            My Library
          </NavLink>

          <NavLink to="/books/new">
            <Plus size={17} aria-hidden="true" />
            Add Book
          </NavLink>

          <NavLink to="/summary">
            <ChartNoAxesColumn size={17} aria-hidden="true" />
            Reading Summary
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
