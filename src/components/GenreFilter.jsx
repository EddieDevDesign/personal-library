export default function GenreFilter({ genres, value, onChange }) {
  return (
    <div className="filter-group">
      <label htmlFor="genre-filter">Filter by genre</label>

      <select
        id="genre-filter"
        name="genre-filter"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">All genres</option>

        {genres.map((genre) => (
          <option key={genre} value={genre}>
            {genre}
          </option>
        ))}
      </select>
    </div>
  );
}
