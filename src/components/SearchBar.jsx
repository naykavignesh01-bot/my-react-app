import { useRef } from "react";

function SearchBar({ search, setSearch, category, setCategory }) {
  const inputRef = useRef(null);

  return (
    <div className="filters">

      {/* 🔍 SEARCH */}
      <input
        ref={inputRef}
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 📂 CATEGORY */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All</option>
        <option value="Electronics">Electronics</option>
        <option value="Fashion">Fashion</option>
        <option value="Sports">Sports</option>
        <option value="Jewelry">Jewelry</option>
        <option value="Home">Home</option>
        <option value="Gaming">Gaming</option>
      </select>

    </div>
  );
}

export default SearchBar;