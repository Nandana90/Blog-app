"use client";

export default function SearchBar({ search, setSearch }) {
  return (
    <div className="search-container">

      <div className="search-icon">
        🔍
      </div>

      <input
        type="text"
        placeholder="Search articles by title, author, or topic..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

    </div>
  );
}