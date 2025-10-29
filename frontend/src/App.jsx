import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import ProjectDetail from "./components/ProjectDetail";
import { setAuthToken } from "./services/api";

// 🔹 Wrapper component to handle login/register toggle cleanly
function AuthWrapper({ setUser }) {
  const [isRegistering, setIsRegistering] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="auth-container">
      {isRegistering ? (
        <>
          <Register onRegister={() => setUser(true)} />
          <p
            className="toggle-link"
            onClick={() => {
              setIsRegistering(false);
              navigate("/login");
            }}
            style={{ cursor: "pointer" }}
          >
            Already have an account? Login
          </p>
        </>
      ) : (
        <>
          <Login onLogin={() => setUser(true)} />
          <p
            className="toggle-link"
            onClick={() => {
              setIsRegistering(true);
              navigate("/register");
            }}
            style={{ cursor: "pointer" }}
          >
            Don't have an account? Register
          </p>
        </>
      )}
    </div>
  );
}

function App() {
  const [user, setUser] = useState(false);

  // Restore token from localStorage on mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setAuthToken(token);
      setUser(true);
    }
  }, []);

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(false);
  };

  return (
    <Router>
      <Routes>
        {/* 🔹 Public Auth Routes */}
        {!user && (
          <>
            <Route path="/login" element={<AuthWrapper setUser={setUser} />} />
            <Route path="/register" element={<AuthWrapper setUser={setUser} />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </>
        )}

        {/* 🔹 Protected Routes */}
        {user && (
          <>
            <Route
              path="/dashboard"
              element={<Dashboard onLogout={handleLogout} />}
            />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </>
        )}
      </Routes>
    </Router>
  );
}

export default App;
