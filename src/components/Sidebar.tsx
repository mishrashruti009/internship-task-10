import { Link, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div
      style={{
        width: "220px",
        background: "#1B365D",
        color: "white",
        minHeight: "100vh",
        padding: "30px",
      }}
    >
      <h2>Menu</h2>

      <Link to="/dashboard">🏠 Dashboard</Link>

      <br />
      <br />

      <Link to="/employees">👥 Employees</Link>

      <br />
      <br />

      <Link to="/reports">📊 Reports</Link>

      <br />
      <br />

      <button
        onClick={logout}
        style={{
          background: "transparent",
          border: "none",
          color: "white",
          cursor: "pointer",
        }}
      >
        🚪 Logout
      </button>
    </div>
  );
}