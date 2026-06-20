import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const data = [
  {
    department: "IT",
    employees: 20,
  },
  {
    department: "HR",
    employees: 15,
  },
  {
    department: "Finance",
    employees: 10,
  },
  {
    department: "Marketing",
    employees: 5,
  },
];

const COLORS = ["#1B365D", "#C8A96B", "#6D8EA0", "#B88E5B"];

export default function Reports() {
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
          <h1
            style={{
              color: "#1B365D",
              marginBottom: "30px",
            }}
          >
            Reports
          </h1>

          <div
            style={{
              display: "flex",
              gap: "40px",
              flexWrap: "wrap",
            }}
          >
            {/* Table */}
            <div
              style={{
                background: "white",
                padding: "25px",
                borderRadius: "20px",
                boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
              }}
            >
              <table
                style={{
                  width: "400px",
                  borderCollapse: "collapse",
                }}
              >
                <thead>
                  <tr
                    style={{
                      background: "#1B365D",
                      color: "white",
                    }}
                  >
                    <th style={thStyle}>Department</th>
                    <th style={thStyle}>Employees</th>
                  </tr>
                </thead>

                <tbody>
                  {data.map((item) => (
                    <tr key={item.department}>
                      <td style={tdStyle}>{item.department}</td>
                      <td style={tdStyle}>{item.employees}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Bar Chart */}
            <div
              style={{
                background: "white",
                padding: "25px",
                borderRadius: "20px",
                boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
              }}
            >
              <h2 style={{ color: "#1B365D" }}>
                Department Distribution
              </h2>

              <BarChart width={400} height={300} data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="department" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="employees" fill="#1B365D" />
              </BarChart>
            </div>

            {/* Pie Chart */}
            <div
              style={{
                background: "white",
                padding: "25px",
                borderRadius: "20px",
                boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
              }}
            >
              <h2 style={{ color: "#1B365D" }}>
                Employee Share
              </h2>

              <PieChart width={350} height={300}>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="employees"
                  label
                >
                  {data.map((_, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
              </PieChart>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const thStyle = {
  padding: "15px",
};

const tdStyle = {
  padding: "15px",
  borderBottom: "1px solid #ddd",
};