import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./component/MainLayout";
import Home from "./component/Home";
import Recipe from "./component/Recipe";
import Favorites from "./component/Favorites";
import ScrollToTop from "./component/ScrollToTop";
import Login from "./component/Login";
import About from "./component/About";

// 🔐 Protected Route Wrapper
function ProtectedRoute({ children }) {
  const currentUser = localStorage.getItem("currentUser");
  return currentUser ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="recipe/:id" element={<Recipe />} />
          <Route
            path="favorites"
            element={
              <ProtectedRoute>
                <Favorites />
              </ProtectedRoute>
            }
          />
          <Route path="login" element={<Login />} />
          <Route path="about" element={<About />} />

        </Route>
      </Routes>
    </>
  );
}

export default App;
