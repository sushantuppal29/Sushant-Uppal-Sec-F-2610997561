
const students = [
  { studentId: 1, name: "Aarav Sharma", marks: 78, attendance: 92 },
  { studentId: 2, name: "Priya Verma",  marks: 55, attendance: 85 },
  { studentId: 3, name: "Rohit Singh",  marks: 62, attendance: 74 },
  { studentId: 4, name: "Sneha Kaur",   marks: 91, attendance: 96 },
  { studentId: 5, name: "Arjun Mehta",  marks: 48, attendance: 68 }
];

console.log("===== Task 1: All Student Records =====");
console.log(students);

const studentWithId3 = students.find(student => student.studentId === 3);
console.log("\n===== Task 2: Student with ID 3 =====");
console.log(studentWithId3);

const studentNames = students.map(student => student.name);
console.log("\n===== Task 3: Names of All Students =====");
console.log(studentNames);

const highScorers = students.filter(student => student.marks >= 60);
console.log("\n===== Task 4: Students with 60 or More Marks =====");
console.log(highScorers);

console.log("\n===== Task 5: Name and Marks of Each Student =====");
students.forEach(student => {
  console.log(`${student.name} - ${student.marks}`);
});

const totalMarks = students.reduce((sum, student) => sum + student.marks, 0);
console.log("\n===== Task 6: Total Marks =====");
console.log("Total marks:", totalMarks);

const averageMarks = students.reduce((sum, student) => sum + student.marks, 0) / students.length;
console.log("\n===== Task 7: Average Marks =====");
console.log("Average marks:", averageMarks.toFixed(2));

console.log("\n===== Task 8: Summary of All Results =====");
console.log("Student with ID 3:", studentWithId3.name);
console.log("Number of students with 60+ marks:", highScorers.length);
console.log("Total marks:", totalMarks);
console.log("Average marks:", averageMarks.toFixed(2));