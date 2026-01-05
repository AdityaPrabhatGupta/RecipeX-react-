import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Favorites.css";

function Favorites() {
  const navigate = useNavigate();

  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");

    if (!currentUser) {
      navigate("/login"); // 🔐 protect page
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || {};
    const favIds = users[currentUser]?.favs || [];

    if (favIds.length === 0) {
      setRecipes([]);
      setLoading(false);
      return;
    }

    Promise.all(
      favIds.map(id =>
        fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
          .then(res => res.json())
          .then(data => data.meals?.[0])
      )
    )
      .then(data => {
        setRecipes(data.filter(Boolean));
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load favorites");
        setLoading(false);
      });
  }, [navigate]);

  const removeFavorite = (id) => {
    const currentUser = localStorage.getItem("currentUser");
    const users = JSON.parse(localStorage.getItem("users")) || {};

    users[currentUser].favs = users[currentUser].favs.filter(fid => fid !== id);
    localStorage.setItem("users", JSON.stringify(users));

    setRecipes(prev => prev.filter(meal => meal.idMeal !== id));
  };

  return (
    <div className={`favorites-glass ${!loading ? "fade-in" : ""}`}>
      <h2>Your Favorite Recipes ❤️</h2>

      {/* 🔹 Loading */}
      {loading && (
        <div className="favorites-grid">
          {[1, 2, 3].map(i => (
            <div key={i} className="favorite-card skeleton-card"></div>
          ))}
        </div>
      )}

      {/* 🔹 Error */}
      {!loading && error && (
        <p className="error-text">{error}</p>
      )}

      {/* 🔹 Empty State */}
      {!loading && !error && recipes.length === 0 && (
        <p className="empty-text">
          You haven’t added any favorites yet 🍽️
        </p>
      )}

      {/* 🔹 Favorites Grid */}
      {!loading && !error && recipes.length > 0 && (
        <div className="favorites-grid">
          {recipes.map(meal => (
            <div key={meal.idMeal} className="favorite-card">
              <Link to={`/recipe/${meal.idMeal}`}>
                <img src={meal.strMealThumb} alt={meal.strMeal} />
                <h4>{meal.strMeal}</h4>
                
              </Link>

              <button
                className="remove-btn"
                onClick={() => removeFavorite(meal.idMeal)}
              >
                ❌ Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;
