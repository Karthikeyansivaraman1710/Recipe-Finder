import { useEffect } from "react";
import "./Recipe.css";

function Recipe({ meal, onClose, onToggleFavorite, isFavorite }) {
    
    // Extract ingredients from meal object
    const getIngredients = () => {
        const ingredients = [];
        for (let i = 1; i <= 20; i++) {
            const ingredient = meal[`strIngredient${i}`];
            const measure = meal[`strMeasure${i}`];
            if (ingredient && ingredient.trim()) {
                ingredients.push({ ingredient, measure: measure || "" });
            }
        }
        return ingredients;
    };

    // Close modal when Escape key is pressed
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape") onClose();
        };
        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [onClose]);

    // Prevent body scroll when modal is open
    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "auto";
        };
    }, []);

    const ingredients = getIngredients();

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>

                {/* Close Button */}
                <button className="close-btn" onClick={onClose}>✕</button>

                {/* Meal Image */}
                <div className="modal-image-wrapper">
                    <img src={meal.strMealThumb} alt={meal.strMeal} />
                    <div className="modal-image-overlay">
                        <div className="modal-tags">
                            {meal.strCategory && (
                                <span className="tag">{meal.strCategory}</span>
                            )}
                            {meal.strArea && (
                                <span className="tag tag-area">{meal.strArea}</span>
                            )}
                        </div>
                    </div>
                </div>

                {/* ✅ modal-content is INSIDE modal div */}
                <div className="modal-content">

                    {/* Title + Favorite Button */}
                    <div className="modal-header">
                        <h2>{meal.strMeal}</h2>
                        <button
                            className={`modal-fav-btn ${isFavorite ? "favorited" : ""}`}
                            onClick={() => onToggleFavorite(meal)}
                        >
                            {isFavorite ? "❤️ Saved" : "🤍 Save"}
                        </button>
                    </div>

                    {/* YouTube Link */}
                    {meal.strYoutube && (
                        <a
                            href={meal.strYoutube}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="youtube-link"
                        >
                            ▶ Watch on YouTube
                        </a>
                    )}

                    {/* Ingredients */}
                    <section className="modal-section">
                        <h3>🧂 Ingredients ({ingredients.length})</h3>
                        <ul className="ingredients-list">
                            {ingredients.map((item, index) => (
                                <li key={index} className="ingredient-item">
                                    <span className="ingredient-name">{item.ingredient}</span>
                                    <span className="ingredient-measure">{item.measure}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    {/* Instructions */}
                    <section className="modal-section">
                        <h3>📋 Instructions</h3>
                        <div className="instructions">
                            {(meal.strInstructions || "")
                                .split("\n")
                                .filter((line) => line.trim())
                                .map((step, index) => (
                                    <p key={index} className="instruction-step">
                                        {step}
                                    </p>
                                ))}
                        </div>
                    </section>

                </div>
                {/* ✅ modal closes here — after modal-content */}

            </div>
        </div>
    );
}

export default Recipe;