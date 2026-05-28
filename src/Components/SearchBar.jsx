import { useRef } from "react";
import "./SearchBar.css";

function SearchBar({
    searchQuery,
    setSearchQuery,
    onSearch,
    showFavorites,
    setShowFavorites,
    favoritesCount,
}) {
    const inputRef = useRef(null);

    // Handle Enter key press
    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            onSearch(searchQuery);
        }
    };

    // Handle search button click
    const handleSearch = () => {
        onSearch(searchQuery);
        setShowFavorites(false);
    };

    // Clear search input
    const handleClear = () => {
        setSearchQuery("");
        onSearch("");
        if (inputRef.current) inputRef.current.focus();
    };

    return (
        <div className="searchBar-wrapper">
            <div className="searchBar">
                <span className="search-icon">🔍</span>
                <input
                    ref={inputRef}
                    type="text"
                    placeholder="Search recipes... (e.g. pasta, chicken, salad)"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                />
                {/* ✅ only shows when there is text */}
                {searchQuery && (
                    <button className="clear-btn" onClick={handleClear}>
                        ✕
                    </button>
                )}
                <button className="search-btn" onClick={handleSearch}>
                    Search
                </button>
            </div>

            <div className="tab-button">
                <button
                    className={`tab-btn ${!showFavorites ? "active" : ""}`}
                    onClick={() => setShowFavorites(false)}
                >
                    🍽️ All Recipes
                </button>
                <button
                    className={`tab-btn ${showFavorites ? "active" : ""}`}
                    onClick={() => setShowFavorites(true)}
                >
                    ❤️ Favorites
                    {favoritesCount > 0 && (
                        <span className="badge">{favoritesCount}</span>
                    )}
                </button>
            </div>
        </div>
    );
}

export default SearchBar;