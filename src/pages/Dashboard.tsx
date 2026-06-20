import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import StatsCard from "../components/StatsCard";

export default function Dashboard() {
  return (
    <div
      style={{
        background: "#F5EFE6",
        minHeight: "100vh",
      }}
    >
      <Navbar />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <div
          style={{
            flex: 1,
            padding: "30px",
          }}
        >
          <h1 style={{ color: "#1B365D" }}>Dashboard</h1>

          <div
            style={{
              display: "flex",
              gap: "20px",
              marginTop: "30px",
            }}
          >
            <StatsCard title="Employees" value={50} />
            <StatsCard title="Managers" value={10} />
            <StatsCard title="Developers" value={25} />
            <StatsCard title="HR Staff" value={15} />
          </div>
        </div>
      </div>
    </div>
  );
}