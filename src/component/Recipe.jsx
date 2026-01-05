import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./Recipe.css";

function Recipe() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [meal, setMeal] = useState(null);
  const [isFav, setIsFav] = useState(false);
  const [loading, setLoading] = useState(true); // 🔹 NEW
  const [error, setError] = useState(""); // 🔹 NEW

  useEffect(() => {
    setLoading(true);
    setError("");

    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then(res => res.json())
      .then(data => {
        if (!data.meals) {
          setError("Recipe not found");
          setLoading(false);
          return;
        }

        setMeal(data.meals[0]);

        const currentUser = localStorage.getItem("currentUser");
        const users = JSON.parse(localStorage.getItem("users")) || {};
        const favs = users[currentUser]?.favs || [];

        setIsFav(favs.includes(id));
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load recipe");
        setLoading(false);
      });
  }, [id]);

  const toggleFav = () => {
    const currentUser = localStorage.getItem("currentUser");

  if (!currentUser) {
  navigate("/login", {
    replace: true,
    state: {
      message: "To access this feature, please login"
    }
  });
  return;
}
    const users = JSON.parse(localStorage.getItem("users")) || {};
    const user = users[currentUser];

    if (!user) return;

    const updatedFavs = isFav
      ? user.favs.filter(fid => fid !== id)
      : [...user.favs, id];

    users[currentUser].favs = updatedFavs;
    localStorage.setItem("users", JSON.stringify(users));

    setIsFav(!isFav);
  };

  if (loading) {
    return (
      <div className="recipe-glass">
        <div className="skeleton skeleton-title"></div>
        <div className="skeleton skeleton-image"></div>
        <div className="skeleton skeleton-line"></div>
        <div className="skeleton skeleton-line"></div>
        <div className="skeleton skeleton-line short"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="recipe-glass">
        <p className="error-text">{error}</p>
      </div>
    );
  }

  return (
    <div className="recipe-glass fade-in">
      <button
        className={`fav-btn ${isFav ? "remove" : ""}`}
        onClick={toggleFav}
      >
        {isFav ? "❌ Remove from Favorites" : "❤️ Add to Favorites"}
      </button>

      <h2>{meal.strMeal}</h2>

      <div className="recipe-meta">
        <span className="meta-chip area">🌍 {meal.strArea}</span>
        <span className="meta-chip category">🍽 {meal.strCategory}</span>
      </div>

      <img src={meal.strMealThumb} alt={meal.strMeal} />

      <div className="recipe-instructions">
        <h3>Instructions</h3>
        <ol>
          {meal.strInstructions
            .replace(/(\r\n|\n|\r)/gm, " ")
            .replace(/step\s*\d+/gi, "")
            .replace(/\d+\s*\./g, "")
            .replace(/\d+\s+/g, "")
            .split(".")
            .map(step => step.trim())
            .filter(step => step.length > 10)
            .map((step, index) => (
              <li key={index}>{step}.</li>
            ))}
        </ol>
      </div>
    </div>
  );
}

export default Recipe;
