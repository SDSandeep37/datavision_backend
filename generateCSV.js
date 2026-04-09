// generateCSV.js
import fs from "fs";
import path from "path";

// Dummy student data
const students = [
  {
    id: 1001,
    firstName: "Arjun",
    lastName: "Sharma",
    age: 20,
    grade: "A",
    email: "arjun.sharma@example.com",
  },
  {
    id: 1002,
    firstName: "Priya",
    lastName: "Verma",
    age: 19,
    grade: "B",
    email: "priya.verma@example.com",
  },
  {
    id: 1003,
    firstName: "Rahul",
    lastName: "Kumar",
    age: 21,
    grade: "A",
    email: "rahul.kumar@example.com",
  },
  {
    id: 1004,
    firstName: "Neha",
    lastName: "Patel",
    age: 22,
    grade: "C",
    email: "neha.patel@example.com",
  },
  {
    id: 1005,
    firstName: "Amit",
    lastName: "Gupta",
    age: 20,
    grade: "B",
    email: "amit.gupta@example.com",
  },
];

// Convert to CSV string
const header = "StudentID,FirstName,LastName,Age,Grade,Email\n";
const rows = students
  .map(
    (student) =>
      `${student.id},${student.firstName},${student.lastName},${student.age},${student.grade},${student.email}`,
  )
  .join("\n");

const csvContent = header + rows;

// Write to file
const filePath = path.join(process.cwd(), "students.csv");
fs.writeFileSync(filePath, csvContent);

console.log(`CSV file created at: ${filePath}`);
