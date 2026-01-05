import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import "./Home.css";

function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false); // 🔹 NEW
  const [error, setError] = useState(""); // 🔹 NEW
  const currentUser = localStorage.getItem("currentUser");

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true);
      setError("");

      fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
        .then(res => res.json())
        .then(data => {
          setRecipes(data.meals || []);
          setLoading(false);
        })
        .catch(() => {
          setError("Failed to load recipes. Please try again.");
          setLoading(false);
        });
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="home-glass">
      {currentUser && (
  <div className="welcome-banner">
    <span className="wave">👋</span>
    <span>
      Heyy!! <strong> {currentUser}</strong>, What’s on menu today ?
    </span>
  </div>
)}

    <h1 className="hero-title">🍽 Discover Recipes</h1>
      <p>Search & explore delicious meals</p>

      <input
        className="glass-search"
        value={query}
        onChange={(e) => setSearchParams({ q: e.target.value })}
        placeholder="Search recipes..."
      />

     {loading && (
  <div className="loading-grid">
    {[1, 2, 3, 4, 5, 6].map(i => (
      <div key={i} className="skeleton-card"></div>
    ))}
  </div>
)}

      {error && <p className="error-text">{error}</p>}

      {!loading && !error && recipes.length === 0 && query && (
        <p className="status-text">No recipes found 😕</p>
      )}

      <div className="glass-grid">
        {!loading &&
          recipes.map(meal => (
            <Link
              key={meal.idMeal}
              to={`recipe/${meal.idMeal}`}
              className="glass-card"
            >
              <img src={meal.strMealThumb} alt={meal.strMeal} />
              <h4>{meal.strMeal}</h4>
            </Link>
          ))}
      </div>
    </div>
  );
}

export default Home;
