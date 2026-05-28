import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import MealCard from "./components/MealCard";
import Recipe from "./components/Recipe";
import "./App.css";

// 🌐 TheMealDB API base URL
const API_BASE = "https://www.themealdb.com/api/json/v1/1";

function App() {
  // ✅ State variables
  const [meals, setMeals] = useState([]);           // list of meals shown in grid
  const [selectedMeal, setSelectedMeal] = useState(null); // meal user clicked on
  const [loading, setLoading] = useState(false);    // loading spinner toggle
  const [searchQuery, setSearchQuery] = useState(""); // what user typed
  const [favorites, setFavorites] = useState(() => {
    // Load favorites from localStorage when app starts
    const saved = localStorage.getItem("recipeFavorites");
    return saved ? JSON.parse(saved) : [];
  });
  const [showFavorites, setShowFavorites] = useState(false);

  // ✅ Fetch random meals when the app first loads
  useEffect(() => {
    fetchRandomMeals();
  }, []);

  // ✅ Save favorites to localStorage whenever favorites change
  useEffect(() => {
    localStorage.setItem("recipeFavorites", JSON.stringify(favorites));
  }, [favorites]);

  // 🔍 Fetch random meals (shown on homepage)
  const fetchRandomMeals = async () => {
    setLoading(true);
    try {
      // Fetch 12 random meals using Promise.all
      const promises = Array.from({ length: 12 }, () =>
        fetch(`${API_BASE}/random.php`).then((res) => res.json())
      );
      const results = await Promise.all(promises);
      const randomMeals = results.map((r) => r.meals[0]);
      setMeals(randomMeals);
    } catch (error) {
      console.error("Error fetching meals:", error);
    } finally {
      setLoading(false);
    }
  };

  // 🔍 Search meals by name
  const searchMeals = async (query) => {
    if (!query.trim()) {
      fetchRandomMeals(); // reset to random if search is cleared
      return;
    }
    setLoading(true);
    setShowFavorites(false);
    try {
      const res = await fetch(`${API_BASE}/search.php?s=${query}`);
      const data = await res.json();
      setMeals(data.meals || []); // if no results, set empty array
    } catch (error) {
      console.error("Error searching meals:", error);
    } finally {
      setLoading(false);
    }
  };

  // ❤️ Toggle favorite (add or remove)
  const toggleFavorite = (meal) => {
    setFavorites((prev) => {
      const exists = prev.find((m) => m.idMeal === meal.idMeal);
      if (exists) {
        return prev.filter((m) => m.idMeal !== meal.idMeal); // remove
      } else {
        return [...prev, meal]; // add
      }
    });
  };

  // Check if a meal is already favorited
  const isFavorite = (mealId) => favorites.some((m) => m.idMeal === mealId);

  // Decide which meals to show (favorites tab or search results)
  const displayedMeals = showFavorites ? favorites : meals;

  return (
    <div className="app">
      {/* 🏠 Header */}
      <header className="header">
        <div className="header-logo">🍽️</div>
        <h1>Recipe <span>Finder</span></h1>
        <p>Search thousands of recipes and save your favorites</p>
      </header>

      {/* 🔍 Search Bar */}
      <SearchBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearch={searchMeals}
        showFavorites={showFavorites}
        setShowFavorites={setShowFavorites}
        favoritesCount={favorites.length}
      />

      {/* 📋 Section Title */}
      <h2 className="section-title">
        {showFavorites
          ? `❤️ My Favorites (${favorites.length})`
          : searchQuery
          ? `Results for "${searchQuery}"`
          : "🔥 Today's Picks"}
        {!showFavorites && meals.length > 0 && (
          <span> — {meals.length} recipes</span>
        )}
      </h2>

      {/* ⏳ Loading Spinner */}
      {loading && (
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>Finding delicious recipes...</p>
        </div>
      )}

      {/* 🍽️ Meal Grid */}
      {!loading && displayedMeals.length > 0 && (
        <div className="meal-grid">
          {displayedMeals.map((meal) => (
            <MealCard
              key={meal.idMeal}
              meal={meal}
              onClick={() => setSelectedMeal(meal)}
              onToggleFavorite={toggleFavorite}
              isFavorite={isFavorite(meal.idMeal)}
            />
          ))}
        </div>
      )}

      {/* 😔 Empty State */}
      {!loading && displayedMeals.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">
            {showFavorites ? "💔" : "🔍"}
          </div>
          <h3>
            {showFavorites ? "No favorites yet!" : "No recipes found"}
          </h3>
          <p>
            {showFavorites
              ? "Click the ❤️ on any recipe to save it here"
              : `Try searching for something else like "pasta" or "chicken"`}
          </p>
        </div>
      )}

      {/* 📖 Recipe Detail Modal */}
      {selectedMeal && (
        <Recipe
          meal={selectedMeal}
          onClose={() => setSelectedMeal(null)}
          onToggleFavorite={toggleFavorite}
          isFavorite={isFavorite(selectedMeal.idMeal)}
        />
      )}
    </div>
  );
}

export default App;
