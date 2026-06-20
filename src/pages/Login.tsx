import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Dashboard from "./Dashboard";

export default function Login() {
  const { role, setRole } = useContext(AuthContext);

  if (role) {
    return <Dashboard />;
  }

  return (
    <div
      style={{
        height: "100vh",
        background: "#F5EFE6",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "20px",
          width: "350px",
        }}
      >
        <h1 style={{ color: "#1B365D" }}>HR Admin Panel</h1>

        <button
          onClick={() => setRole("admin")}
          style={{
            width: "100%",
            padding: "15px",
            marginTop: "20px",
            background: "#1B365D",
            color: "white",
            border: "none",
            borderRadius: "10px",
          }}
        >
          Login as Admin
        </button>
      </div>
    </div>
  );
}