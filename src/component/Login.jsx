import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Login.css";

function Login() {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState(""); // 🔹 redirect message

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state?.message) {
      setInfo(location.state.message);

      // clear state so it doesn't reappear
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location, navigate]);

  const handleLogin = () => {
    setError("");

    if (!userId || !password) {
      setError("Please enter User ID and Password");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || {};

    if (!users[userId]) {
      users[userId] = {
        password,
        favs: []
      };
      localStorage.setItem("users", JSON.stringify(users));
    }

    if (users[userId].password === password) {
      localStorage.setItem("currentUser", userId);
      navigate("/", { replace: true });
    } else {
      setError("Wrong password");
    }
  };

  return (
    <div className="login-glass">
      <h2>Login</h2>

      {info && (
        <p className="login-info">
          {info}
        </p>
      )}

      <input
        placeholder="User ID"
        value={userId}
        onChange={(e) => setUserId(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {error && <p className="login-error">{error}</p>}

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;
