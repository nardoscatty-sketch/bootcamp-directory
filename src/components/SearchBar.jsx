// SearchBar: a controlled input.
// The text lives in the parent's state (value) and every key press
// calls onChange, so the parent can update the list live.
function SearchBar({ value, onChange }) {
  return (
    <div className="search">
      <label htmlFor="search-input" className="visually-hidden">
        Search students by name or course
      </label>
      <input
        id="search-input"
        type="search"
        className="search-input"
        placeholder="Search by name or course..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="off"
      />
    </div>
  );
}

export default SearchBar;
