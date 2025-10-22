import React from "react";

// Props for the search bar component
interface SearchBarProps {
  searchQuery: string; // current search text
  onSearchChange: (query: string) => void; // callback when user types in the search box
}

const SearchBar: React.FC<SearchBarProps> = ({ searchQuery, onSearchChange }) => {
  return (
    // Input field for filtering table data
    <input
      type="text"
      placeholder="Search by name, email or role" // guiding text for the user
      value={searchQuery} // controlled input bound to searchQuery state
      onChange={(event) => onSearchChange(event.target.value)} // update search query on typing
      className="search-bar" // styling from CSS
    />
  );
};

export default SearchBar;
