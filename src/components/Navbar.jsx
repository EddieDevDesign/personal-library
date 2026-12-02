import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">
      <NavLink to="/" className="brand">
        Personal Library
      </NavLink>

      <nav aria-label="Main navigation">
        <NavLink to="/" end>
          My Library
        </NavLink>

        <NavLink to="/books/new">Add Book</NavLink>

        <NavLink to="/summary">Reading Summary</NavLink>
      </nav>
    </header>
  );
}
