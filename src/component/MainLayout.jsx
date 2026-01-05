import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./MainLayout.css";

function MainLayout() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const user = localStorage.getItem("currentUser");
    setCurrentUser(user);
  }, []);

  useEffect(() => {
    const handleStorageChange = () => {
      setCurrentUser(localStorage.getItem("currentUser"));
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
    navigate("/login");
  };

  return (
    <>
      <nav className="glass-navbar">
        <div className="nav-inner">
          <h2
            className="brand clickable"
            onClick={() => navigate("/")}
          >
            🍲 RecipeX
          </h2>

          <div className="nav-links">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/favorites">Favorites</NavLink>
            <NavLink to="/about">About</NavLink>

            {!currentUser && (
              <NavLink to="/login" className="nav-btn">
                Login
              </NavLink>
            )}

            {currentUser && (
              <button
                className="nav-btn logout"
                onClick={handleLogout}
                aria-label="Logout"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </nav>

      <main className="layout-container">
        <Outlet />
        <footer className="site-footer">
          <p>
            © {new Date().getFullYear()} <span>Aditya</span>
          </p>
        </footer>
      </main>
    </>
  );
}

export default MainLayout;
