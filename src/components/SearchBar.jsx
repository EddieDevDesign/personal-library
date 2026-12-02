export default function SearchBar({ value, onChange }) {
  return (
    <div className="filter-group">
      <label htmlFor="author-search">Search by author</label>

      <input
        id="author-search"
        name="author-search"
        type="search"
        placeholder="Enter an author's name..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
