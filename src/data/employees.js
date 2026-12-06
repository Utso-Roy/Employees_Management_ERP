// src/data/employees.js
export const departments = ["Engineering", "Finance", "Human Resources", "Marketing", "Operations", "Sales"];

const today = new Date();
const thisMonth = new Date(today.getFullYear(), today.getMonth(), 1);
const previousMonth = new Date(today.getFullYear(), today.getMonth() - 1, 8);

const people = [
  ["Amelia Chen", "Engineering", "Frontend Engineer", "Active"],
  ["Noah Williams", "Sales", "Account Executive", "Active"],
  ["Isabella Patel", "Human Resources", "People Operations Lead", "On Leave"],
  ["Liam Thompson", "Operations", "Operations Manager", "Active"],
  ["Mia Robinson", "Marketing", "Brand Strategist", "Active"],
  ["Lucas Nguyen", "Finance", "Financial Analyst", "Active"],
  ["Sophia Garcia", "Engineering", "Product Engineer", "Active"],
  ["Ethan Brooks", "Sales", "Sales Development Rep", "Inactive"],
  ["Ava Martinez", "Marketing", "Content Designer", "On Leave"],
  ["Oliver Kim", "Engineering", "Engineering Manager", "Active"],
  ["Charlotte Reed", "Finance", "Payroll Specialist", "Active"],
  ["Elijah Ross", "Operations", "Logistics Coordinator", "Active"],
  ["Harper Wilson", "Human Resources", "Talent Partner", "Active"],
  ["James Osei", "Operations", "Inventory Analyst", "Active"],
  ["Evelyn Rivera", "Sales", "Customer Success Lead", "On Leave"],
  ["Henry Clark", "Engineering", "QA Engineer", "Active"],
  ["Abigail Lewis", "Marketing", "Marketing Coordinator", "Active"],
  ["Benjamin Ali", "Finance", "Accounting Associate", "Inactive"],
];

export default people.map(([name, department, designation, status], index) => ({
  id: "EMP-" + String(index + 1).padStart(3, "0"),
  name,
  email: name.toLowerCase().replaceAll(" ", ".") + "@example.com",
  phone: "+1 (202) 555-" + String(100 + index).padStart(4, "0"),
  department,
  designation,
  status,
  joinDate: index > 14 && status === "Active" ? thisMonth : index > 12 ? previousMonth : new Date(today.getFullYear() - 1, index % 12, index + 1),
  salary: 55000 + index * 2500,
  location: ["New York", "Chicago", "Remote"][index % 3],
  attendance: { present: 18 + index % 4, absent: index % 3, leaveTaken: index % 5, leaveRemaining: 20 - index % 5 },
}));
