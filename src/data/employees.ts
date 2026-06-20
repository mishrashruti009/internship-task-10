export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  role: string;
}

export const employeesData: Employee[] = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    department: "IT",
    role: "Developer",
  },
  {
    id: 2,
    name: "Emma Wilson",
    email: "emma@example.com",
    department: "HR",
    role: "HR Manager",
  },
  {
    id: 3,
    name: "David Brown",
    email: "david@example.com",
    department: "Finance",
    role: "Accountant",
  },
];