import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { employeesData } from "../data/employees";
import type { Employee } from "../data/employees";

export default function EmployeePage() {
  const [employees, setEmployees] =
    useState<Employee[]>(employeesData);

  const [search, setSearch] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [role, setRole] = useState("");

  const addEmployee = () => {
    if (
      name === "" ||
      email === "" ||
      department === "" ||
      role === ""
    )
      return;

    const newEmployee: Employee = {
      id: employees.length + 1,
      name,
      email,
      department,
      role,
    };

    setEmployees([...employees, newEmployee]);

    setName("");
    setEmail("");
    setDepartment("");
    setRole("");
  };

  const deleteEmployee = (id: number) => {
    setEmployees(
      employees.filter((emp) => emp.id !== id)
    );
  };

  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase())
  );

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
          <h1 style={{ color: "#1B365D" }}>
            Employees
          </h1>

          <input
            type="text"
            placeholder="Search employee"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            style={{
              padding: "10px",
              width: "300px",
              marginBottom: "20px",
            }}
          />

          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "20px",
              marginBottom: "30px",
            }}
          >
            <h2>Add Employee</h2>

            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />

            <br />
            <br />

            <input
              type="text"
              placeholder="Email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

            <br />
            <br />

            <input
              type="text"
              placeholder="Department"
              value={department}
              onChange={(e) =>
                setDepartment(e.target.value)
              }
            />

            <br />
            <br />

            <input
              type="text"
              placeholder="Role"
              value={role}
              onChange={(e) =>
                setRole(e.target.value)
              }
            />

            <br />
            <br />

            <button
              onClick={addEmployee}
            >
              Add Employee
            </button>
          </div>

          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "20px",
            }}
          >
            <table
              style={{
                width: "100%",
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
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Role</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredEmployees.map((emp) => (
                  <tr key={emp.id}>
                    <td>{emp.id}</td>
                    <td>{emp.name}</td>
                    <td>{emp.email}</td>
                    <td>{emp.department}</td>
                    <td>{emp.role}</td>

                    <td>
                      <button
                        onClick={() =>
                          deleteEmployee(emp.id)
                        }
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}