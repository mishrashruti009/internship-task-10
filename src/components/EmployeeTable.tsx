import { employeesData } from "../data/employees";

export default function EmployeeTable() {
  return (
    <div
      style={{
        background: "white",
        padding: "25px",
        borderRadius: "20px",
        boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
        overflowX: "auto",
      }}
    >
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          textAlign: "left",
        }}
      >
        <thead>
          <tr
            style={{
              backgroundColor: "#1B365D",
              color: "white",
            }}
          >
            <th style={thStyle}>ID</th>
            <th style={thStyle}>Name</th>
            <th style={thStyle}>Email</th>
            <th style={thStyle}>Department</th>
            <th style={thStyle}>Role</th>
          </tr>
        </thead>

        <tbody>
          {employeesData.map((emp) => (
            <tr key={emp.id}>
              <td style={tdStyle}>{emp.id}</td>
              <td style={tdStyle}>{emp.name}</td>
              <td style={tdStyle}>{emp.email}</td>
              <td style={tdStyle}>{emp.department}</td>
              <td style={tdStyle}>{emp.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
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