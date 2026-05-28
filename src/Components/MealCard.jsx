import "./MealCard.css";


function MealCard({meal,onClick,onToggleFavorite,isFavorite}){
    return(
        <div className="meal-card" onClick={onClick}>
            <div className="meal-card-image-wrapper">
                <img src={meal.strMealThumb}
                     alt={meal.strMeal}
                     className="meal-card-image"
                     loading="lazy"
                      />
                      <button className={`favorite-btn ${isFavorite?"favorited":""}`}
                      onClick={(e)=>{
                        e.stopPropagation()//prevent opening model when clicking heart
                        onToggleFavorite(meal)
                      }}
                      title={isFavorite? "Remove from favorites":"Add to favorites"}>
                        {isFavorite?"❤️":"🤍"}
                        
                      </button>
            </div>
            <div className="meal-card-info">
                <h3 className="meal-card-title">{meal.strMeal}</h3>
                <div className="meal-card-meta">
                    {meal.strCategory &&(
                        <span className="tag">{meal.strCategory}</span>
                    )}
                    {meal.strArea &&(
                        <span className="tag tag-area">{meal.strArea}</span>
                    )}
                </div>
                <p className="meal-card-cta">View recipe</p>
            </div>
        </div>
    )
}
export default MealCard